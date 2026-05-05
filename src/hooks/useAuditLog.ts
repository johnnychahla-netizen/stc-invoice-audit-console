import { useEffect, useMemo, useRef, useCallback } from 'react';
import { useAuth } from './useAuth';
import { Entities } from '@uipath/uipath-typescript/entities';
interface AuditEventInput {
  InvoiceID: string;
  Action: string;
  FieldPath: string | null;
  OldValue: string | null;
  NewValue: string | null;
}
export function useAuditLog() {
  const { sdk, isAuthenticated } = useAuth();
  const entities = useMemo(() => sdk ? new Entities(sdk) : null, [sdk]);
  const queueRef = useRef<AuditEventInput[]>([]);
  const flushTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flush = useCallback(async () => {
    if (!entities || !isAuthenticated || queueRef.current.length === 0) return;
    const events = [...queueRef.current];
    queueRef.current = [];
    try {
      const allEntities = await entities.getAll();
      const auditEntity = allEntities.find(e => e.name === 'Telco_AuditEvent');
      if (!auditEntity) {
        console.error('Telco_AuditEvent entity not found');
        return;
      }
      const records = events.map(e => ({
        InvoiceID: e.InvoiceID,
        UserID: 'current-user',
        Timestamp: new Date().toISOString(),
        Action: e.Action,
        FieldPath: e.FieldPath,
        OldValue: e.OldValue,
        NewValue: e.NewValue,
      }));
      await auditEntity.insertRecords(records);
    } catch (err) {
      console.error('Failed to write audit events:', err);
    }
  }, [entities, isAuthenticated]);
  useEffect(() => {
    const interval = setInterval(() => {
      flush();
    }, 2000);
    return () => {
      clearInterval(interval);
      flush();
    };
  }, [flush]);
  const logEvent = useCallback((event: AuditEventInput) => {
    queueRef.current.push(event);
    if (flushTimeoutRef.current) {
      clearTimeout(flushTimeoutRef.current);
    }
    flushTimeoutRef.current = setTimeout(() => {
      flush();
    }, 500);
  }, [flush]);
  return { logEvent };
}
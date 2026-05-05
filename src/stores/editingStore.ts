import { create } from 'zustand';
import type { Telco_ExtractedRow, Telco_CallRecord, Telco_TaxInvoiceLine } from '../types/entities';
interface EditingState {
  editedRows: Record<string, Partial<Telco_ExtractedRow>>;
  editedCallRecords: Record<string, Partial<Telco_CallRecord>>;
  editedTaxLines: Record<string, Partial<Telco_TaxInvoiceLine>>;
  validationErrors: Record<string, string>;
  isSaving: boolean;
  setEditedRow: (rowId: string, changes: Partial<Telco_ExtractedRow>) => void;
  setEditedCallRecord: (recordId: string, changes: Partial<Telco_CallRecord>) => void;
  setEditedTaxLine: (lineId: string, changes: Partial<Telco_TaxInvoiceLine>) => void;
  setValidationError: (key: string, error: string | null) => void;
  setSaving: (saving: boolean) => void;
  clearEdits: () => void;
}
export const useEditingStore = create<EditingState>((set) => ({
  editedRows: {},
  editedCallRecords: {},
  editedTaxLines: {},
  validationErrors: {},
  isSaving: false,
  setEditedRow: (rowId, changes) =>
    set((state) => ({
      editedRows: { ...state.editedRows, [rowId]: { ...state.editedRows[rowId], ...changes } },
    })),
  setEditedCallRecord: (recordId, changes) =>
    set((state) => ({
      editedCallRecords: { ...state.editedCallRecords, [recordId]: { ...state.editedCallRecords[recordId], ...changes } },
    })),
  setEditedTaxLine: (lineId, changes) =>
    set((state) => ({
      editedTaxLines: { ...state.editedTaxLines, [lineId]: { ...state.editedTaxLines[lineId], ...changes } },
    })),
  setValidationError: (key, error) =>
    set((state) => {
      const next = { ...state.validationErrors };
      if (error === null) {
        delete next[key];
      } else {
        next[key] = error;
      }
      return { validationErrors: next };
    }),
  setSaving: (isSaving) => set({ isSaving }),
  clearEdits: () => set({ editedRows: {}, editedCallRecords: {}, editedTaxLines: {}, validationErrors: {} }),
}));
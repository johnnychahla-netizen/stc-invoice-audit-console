import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Toaster, toast } from '@/components/ui/sonner';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
export function SettingsPage() {
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [settings, setSettings] = useState({
    approvalEmailTemplate: 'Dear {customerName},\n\nYour invoice {invoiceSerial} has been approved.\n\nAmount Due: {amountDue}\nDue Date: {dueDate}\n\nThank you for your business.\n\nSaudi Telecom Company',
    rejectionEmailTemplate: 'Dear {customerName},\n\nYour invoice {invoiceSerial} has been rejected for the following reasons:\n\n{rejectionReasons}\n\nPlease resubmit with corrections.\n\nSaudi Telecom Company',
    agentVersionThreshold: '1.0.0',
    validationRules: 'Total mismatch threshold: 0.01\nRequired fields: CustomerName, AccountNumber, InvoiceSerial',
    auditRetentionDays: '365',
  });
  const handleSave = async () => {
    setIsSaving(true);
    try {
      localStorage.setItem('stc_audit_settings', JSON.stringify(settings));
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success('Settings saved successfully');
    } catch (err) {
      toast.error('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };
  return (
    <div className="min-h-screen bg-[#F8F9FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
                <p className="text-sm text-gray-500 mt-1">Configure workflow parameters and system settings</p>
              </div>
            </div>
            <Button onClick={handleSave} disabled={isSaving} className="bg-[#4F008C] hover:bg-[#3D006B]">
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Email Templates</CardTitle>
                <CardDescription>Customize email notifications sent to customers</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="approval-template">Approval Email Template</Label>
                  <Textarea
                    id="approval-template"
                    value={settings.approvalEmailTemplate}
                    onChange={(e) => setSettings(prev => ({ ...prev, approvalEmailTemplate: e.target.value }))}
                    rows={8}
                    className="font-mono text-sm"
                  />
                  <p className="text-xs text-gray-500">
                    Available variables: {'{customerName}'}, {'{invoiceSerial}'}, {'{amountDue}'}, {'{dueDate}'}
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rejection-template">Rejection Email Template</Label>
                  <Textarea
                    id="rejection-template"
                    value={settings.rejectionEmailTemplate}
                    onChange={(e) => setSettings(prev => ({ ...prev, rejectionEmailTemplate: e.target.value }))}
                    rows={8}
                    className="font-mono text-sm"
                  />
                  <p className="text-xs text-gray-500">
                    Available variables: {'{customerName}'}, {'{invoiceSerial}'}, {'{rejectionReasons}'}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Validation Rules</CardTitle>
                <CardDescription>Configure invoice validation thresholds and requirements</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="agent-version">Minimum Agent Version</Label>
                  <Input
                    id="agent-version"
                    value={settings.agentVersionThreshold}
                    onChange={(e) => setSettings(prev => ({ ...prev, agentVersionThreshold: e.target.value }))}
                    placeholder="1.0.0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="validation-rules">Validation Rules</Label>
                  <Textarea
                    id="validation-rules"
                    value={settings.validationRules}
                    onChange={(e) => setSettings(prev => ({ ...prev, validationRules: e.target.value }))}
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Audit Settings</CardTitle>
                <CardDescription>Configure audit trail retention and logging</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="retention-days">Audit Retention Period (days)</Label>
                  <Input
                    id="retention-days"
                    type="number"
                    value={settings.auditRetentionDays}
                    onChange={(e) => setSettings(prev => ({ ...prev, auditRetentionDays: e.target.value }))}
                    min="30"
                    max="3650"
                  />
                  <p className="text-xs text-gray-500">
                    Audit events older than this period will be archived
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Toaster richColors closeButton />
    </div>
  );
}
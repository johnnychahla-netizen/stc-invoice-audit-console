import { create } from 'zustand';
import type { Telco_Invoice } from '../types/entities';
interface InvoiceListState {
  invoices: Telco_Invoice[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  statusFilter: 'all' | 'Pending Review' | 'Approved' | 'Rejected';
  setInvoices: (invoices: Telco_Invoice[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (status: 'all' | 'Pending Review' | 'Approved' | 'Rejected') => void;
}
export const useInvoiceListStore = create<InvoiceListState>((set) => ({
  invoices: [],
  isLoading: false,
  error: null,
  searchQuery: '',
  statusFilter: 'all',
  setInvoices: (invoices) => set({ invoices }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
}));
interface InvoiceDetailState {
  invoice: Telco_Invoice | null;
  activeTab: string;
  setInvoice: (invoice: Telco_Invoice | null) => void;
  setActiveTab: (tab: string) => void;
}
export const useInvoiceDetailStore = create<InvoiceDetailState>((set) => ({
  invoice: null,
  activeTab: 'customer',
  setInvoice: (invoice) => set({ invoice }),
  setActiveTab: (activeTab) => set({ activeTab }),
}));
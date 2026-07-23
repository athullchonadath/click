export interface OrderHeader {
  orderId: string;
  trackingId: string;
  paymentCompleted: string;
  orderPlaced: string;
  assigned: string;
  applied: string;
  dispatched: string;
  delivered: string;
}

export interface CaseDetails {
  caseNumber: string;
  legalName: string;
  name: string;
  email: string;
  phone: string;
  deliveryFeedback: string;
}

export interface OrderAddress {
  pincode: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  district: string;
  state: string;
  country: string;
}

export interface OrderProduct {
  id: number;
  title: string;
  type: string;
  orderDate: string;
  file: string;
}

export interface ESignDoc {
  id: number;
  title: string;
  digioId: string;
  status: string;
  signedDocUrl: string;
  auditLogUrl: string;
}

export interface OrderData {
  header: OrderHeader;
  caseDetails: CaseDetails;
  address: OrderAddress;
  products: OrderProduct[];
  eSignDocs: ESignDoc[];
}

export type TabId = 'case' | 'address' | 'products' | 'esign';

export interface TabItem {
  id: TabId;
  label: string;
}

export interface OrderDetailsModalProps {
  open: boolean;
  onClose: () => void;
}
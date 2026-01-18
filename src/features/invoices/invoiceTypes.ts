export interface InvoiceItem {
  productId: number
  sku: string
  productName: string
  quantity: number
  unitPrice: number
  discount: number
  tax: number
  total: number
}

export interface Invoice {
  id: number
  invoiceNumber: string
  salesOrderId: number
  salesOrderNumber: string
  customerId: number
  customerName: string
  invoiceDate: string
  dueDate: string
  items: InvoiceItem[]
  subtotal: number
  discount: number
  tax: number
  shipping: number
  totalAmount: number
  paidAmount: number
  balanceAmount: number
  paymentStatus: 'paid' | 'unpaid' | 'partial'
  paymentMethod: string
  status: 'paid' | 'unpaid'
  notes?: string
  billingAddress: string
  createdAt: string
  updatedAt: string
}

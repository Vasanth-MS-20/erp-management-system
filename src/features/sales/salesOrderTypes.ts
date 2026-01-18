export interface SalesOrderItem {
  productId: number
  sku: string
  productName: string
  quantity: number
  unitPrice: number
  discount: number
  tax: number
  total: number
}

export interface SalesOrder {
  id: number
  orderNumber: string
  customerId: number
  customerName: string
  orderDate: string
  expectedDeliveryDate: string
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled'
  paymentStatus: 'paid' | 'unpaid' | 'partial'
  items: SalesOrderItem[]
  subtotal: number
  discount: number
  tax: number
  shipping: number
  totalAmount: number
  notes?: string
  salesRepId: number
  salesRepName: string
  createdAt: string
  updatedAt: string
}

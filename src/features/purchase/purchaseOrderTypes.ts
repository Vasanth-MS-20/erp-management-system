export interface PurchaseOrder {
  id: number
  supplierId: number
  supplierName: string
  orderDate: string
  totalAmount: number
  status: 'received' | "in_transit" | 'draft' | "confirmed" | "pending"
  createdAt: string
}


// export interface PurchaseOrderItem {
//   productId: number
//   sku: string
//   productName: string
//   quantity: number
//   unitCost: number
//   tax: number
//   total: number
// }

// export interface PurchaseOrder {
//   id: number
//   orderNumber: string
//   supplierId: number
//   supplierName: string
//   orderDate: string
//   expectedDeliveryDate: string
//   status: 'pending' | 'received' | 'cancelled'
//   paymentStatus: 'paid' | 'unpaid'
//   subtotal: number
//   tax: number
//   shipping: number
//   totalAmount: number
//   items: PurchaseOrderItem[]
//   createdAt: string
//   updatedAt: string
// }


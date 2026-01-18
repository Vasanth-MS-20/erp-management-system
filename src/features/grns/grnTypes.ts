export interface GRNItem {
  productId: number
  sku: string
  productName: string
  orderedQuantity: number
  receivedQuantity: number
  acceptedQuantity: number
  rejectedQuantity: number
  rejectionReason: string
  unitCost: number
}

export interface GRN {
  id: number
  grnNumber: string
  purchaseOrderId: number
  purchaseOrderNumber: string
  supplierId: number
  supplierName: string
  receivedDate: string
  receivedBy: string
  receivedById: number
  items: GRNItem[]
  status: 'pending' | 'completed'
  warehouseLocation: string
  notes: string
  createdAt: string
  updatedAt: string
}

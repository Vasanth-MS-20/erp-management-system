import { z } from 'zod'

export const grnItemSchema = z.object({
  productId: z.number(),
  sku: z.string(),
  productName: z.string(),
  orderedQuantity: z.number().min(0),
  receivedQuantity: z.number().min(0),
  acceptedQuantity: z.number().min(0),
  rejectedQuantity: z.number().min(0),
  rejectionReason: z.string().optional(),
  unitCost: z.number().min(0)
})

export const grnSchema = z.object({
  grnNumber: z.string().min(3),
  // purchaseOrderId: z.number(),
  // purchaseOrderNumber: z.string(),
  supplierId: z.number(),
  supplierName: z.string(),
  receivedDate: z.string(),
  receivedBy: z.string(),
  warehouseLocation: z.string(),
  status: z.enum(['pending', 'completed']),
  notes: z.string().optional(),
  items: z.array(grnItemSchema)
})

export type GRNFormValues = z.infer<typeof grnSchema>

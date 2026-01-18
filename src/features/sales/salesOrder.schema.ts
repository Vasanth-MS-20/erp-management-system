import { z } from 'zod'

export const salesOrderItemSchema = z.object({
  productId: z.number(),
  sku: z.string(),
  productName: z.string(),
  quantity: z.number().min(1),
  unitPrice: z.number().positive(),
  discount: z.number().min(0),
  tax: z.number().min(0),
  total: z.number().positive()
})

export const salesOrderSchema = z.object({
  orderNumber: z.string().min(3),
  customerName: z.string(),
  status: z.enum(['pending', 'confirmed', 'delivered', 'cancelled']),
  totalAmount: z.number().min(1, 'Amount required'),
  // customerId: z.number(),
  // orderDate: z.string(),
  // expectedDeliveryDate: z.string(),
  // paymentStatus: z.enum(['paid', 'unpaid', 'partial']),
  // items: z.array(salesOrderItemSchema).min(1),
  // shipping: z.number().min(0),
  // notes: z.string().optional(),
})

export type SalesOrderFormValues = z.infer<typeof salesOrderSchema>

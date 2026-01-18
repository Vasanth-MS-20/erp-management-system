import { z } from 'zod'

export const invoiceItemSchema = z.object({
  productId: z.number(),
  sku: z.string(),
  productName: z.string(),
  quantity: z.number().min(1),
  unitPrice: z.number().positive(),
  discount: z.number().min(0),
  tax: z.number().min(0),
  total: z.number().positive()
})

export const invoiceSchema = z.object({
  invoiceNumber: z.string().min(3),
  customerName: z.string().min(2),
  totalAmount: z.number(),
  status: z.enum(['paid', 'partial', 'pending']),
  billingAddress: z.string()
  // invoiceDate: z.string(),
  // dueDate: z.string(),
  // items: z.array(invoiceItemSchema).min(1),
  // subtotal: z.number(),
  // discount: z.number(),
  // tax: z.number(),
  // shipping: z.number(),
  // paidAmount: z.number(),
  // balanceAmount: z.number(),
  // paymentStatus: z.enum(['paid', 'unpaid', 'partial']),
  // paymentMethod: z.string(),
})

export type InvoiceFormValues = z.infer<typeof invoiceSchema>

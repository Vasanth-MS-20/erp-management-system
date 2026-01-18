import { z } from 'zod';

export const purchaseSchema = z.object({
  supplierId: z.number().positive().min(0, 'Supplier required'),
  supplierName: z.string().min(2),
  orderDate: z.string(),
  totalAmount: z.number().min(1, 'Amount required'),
  status: z.enum(['confirmed', 'pending', 'received', "in_transit", 'draft']),
  orderNumber: z.string().min(2),
});

export type PurchaseFormValues = z.infer<
  typeof purchaseSchema
>;

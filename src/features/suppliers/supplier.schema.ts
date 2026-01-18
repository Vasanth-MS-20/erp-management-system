import { z } from 'zod'

export const supplierSchema = z.object({
  name: z.string().min(2),
  contactPerson: z.string().min(2),
  email: z.string().email(),
  category: z.string().min(2),
  // phone: z.string().min(8),
  // paymentTerms: z.string(),
  status: z.enum(['active', 'inactive'])
})

export type SupplierFormValues = z.infer<typeof supplierSchema>

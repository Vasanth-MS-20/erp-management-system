import { z } from 'zod'

export const customerSchema = z.object({
  name: z.string().min(2),
  contactPerson: z.string().min(2),
  email: z.string().email(),
  // phone: z.string().min(8),
  creditLimit: z.number().min(0),
  // paymentTerms: z.string(),
  status: z.enum(['active', 'inactive'])
})

export type CustomerFormValues = z.infer<typeof customerSchema>

import { z } from 'zod'

export const productSchema = z.object({
  sku: z.string().min(3),
  title: z.string().min(3),
  category: z.string().min(2),
  price: z.number().positive(),
  cost: z.number().positive(),
  stock: z.number().int().min(0),
  reorderLevel: z.number().int().min(0),
  // supplier: z.string().min(2),
  // unit: z.string(),
  status: z.enum(['active', 'inactive'])
})

export type ProductFormValues = z.infer<typeof productSchema>

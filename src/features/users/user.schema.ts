import { z } from 'zod'

const baseUserSchema = {
  name: z.string().min(2),
  email: z.string().email(),
  role: z.enum(['admin', 'sales', 'purchase', 'inventory']),
  department: z.string().min(2),
  status: z.enum(['active', 'inactive'])
}

export const addUserSchema = z.object({
  clerkUserId: z.string()
  .startsWith("user_", { message: "ID must start with 'user_'" })
  .min(25, { message: "ID is too short" })
  .max(32, { message: "ID is too long" }),
  ...baseUserSchema
})

export const editUserSchema = z.object(baseUserSchema)

export type AddUserFormValues = z.infer<typeof addUserSchema>
export type EditUserFormValues = z.infer<typeof editUserSchema>


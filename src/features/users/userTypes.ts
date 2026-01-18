export type UserRole =
  | 'admin'
  | 'sales'
  | 'purchase'
  | 'inventory'

export interface User {
  id: number
  clerkUserId: string
  name: string
  email: string
  role: UserRole
  department: string
  status: 'active' | 'inactive'
  permissions: string[]
  createdAt: string
}

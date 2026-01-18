export interface Supplier {
  id: number
  name: string
  contactPerson: string
  email: string
  phone: string
  category: string
  paymentTerms: string
  outstandingBalance: number
  status: 'active' | 'inactive'
  createdAt: string
}

export interface Customer {
  id: number
  name: string
  contactPerson: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  country: string
  zipCode: string
  taxId: string
  creditLimit: number
  outstandingBalance: number
  paymentTerms: string
  category: string
  rating: number
  status: 'active' | 'inactive'
  createdAt: string
}

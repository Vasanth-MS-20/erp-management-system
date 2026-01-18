export interface Product {
  id: number
  sku: string
  title: string
  description: string
  category: string
  price: number
  cost: number
  stock: number
  reorderLevel: number
  supplier: string
  supplierId: number
  unit: string
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
}

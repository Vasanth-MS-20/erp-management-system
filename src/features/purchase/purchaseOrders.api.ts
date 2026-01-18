import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { PurchaseOrder } from './purchaseOrderTypes'
import { useApiFetch } from '@/lib/apiFetch'

const BASE_URL = 'http://localhost:3001/purchaseOrders'

export const useGetPurchaseOrders = (
  page: number,
  limit: number,
  search: string,
  sortBy: string,
  order: 'asc' | 'desc'
) =>
  useQuery({
    queryKey: ['purchaseOrders', page, limit, search, sortBy, order],
    queryFn: async () => {
      const pageFix = search ? 1 : page
      const res = await fetch(
        `${BASE_URL}?_page=${pageFix}&_limit=${limit}&q=${search}&_sort=${sortBy}&_order=${order}`
      )

      return {
        data: (await res.json()) as PurchaseOrder[],
        total: Number(res.headers.get('X-Total-Count'))
      }
    },
    placeholderData: (p) => p
  })

export const useAddPurchaseOrder = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (data: Omit<PurchaseOrder, 'id'>) =>
      apiFetch<PurchaseOrder>(BASE_URL, {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['purchaseOrders'] })
  })
}

export const useUpdatePurchaseOrder = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: PurchaseOrder }) =>
      apiFetch<PurchaseOrder>(`${BASE_URL}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['purchaseOrders'] })
  })
}

export const useDeletePurchaseOrder = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (id: number) =>
      apiFetch<void>(`${BASE_URL}/${id}`, { method: 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['purchaseOrders'] })
  })
}

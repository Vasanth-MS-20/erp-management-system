import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { type SalesOrder } from './salesOrderTypes'
import { useApiFetch } from '@/lib/apiFetch'

const BASE_URL = 'http://localhost:3001/salesOrders'

export const useGetSalesOrders = (
  page: number,
  limit: number,
  search: string,
  sortBy: string,
  order: 'asc' | 'desc'
) => {
  return useQuery({
    queryKey: ['salesOrders', page, limit, search, sortBy, order],
    queryFn: async () => {
      const pageFix = search ? 1 : page

      const res = await fetch(
        `${BASE_URL}?_page=${pageFix}&_limit=${limit}&q=${search}&_sort=${sortBy}&_order=${order}`
      )

      if (!res.ok) throw new Error('Failed to fetch sales orders')

      return {
        data: (await res.json()) as SalesOrder[],
        total: Number(res.headers.get('X-Total-Count'))
      }
    },
    placeholderData: (prev) => prev
  })
}

export const useAddSalesOrder = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (data: Omit<SalesOrder, 'id'>) =>
      apiFetch<SalesOrder>(BASE_URL, {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['salesOrders'] })
  })
}

export const useUpdateSalesOrder = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: SalesOrder }) =>
      apiFetch<SalesOrder>(`${BASE_URL}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['salesOrders'] })
  })
}

export const useDeleteSalesOrder = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (id: number) =>
      apiFetch<void>(`${BASE_URL}/${id}`, { method: 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['salesOrders'] })
  })
}

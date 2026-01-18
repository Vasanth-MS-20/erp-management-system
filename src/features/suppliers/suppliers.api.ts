import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { type Supplier } from './supplierTypes'
import { useApiFetch } from '@/lib/apiFetch'

const BASE_URL = 'http://localhost:3001/suppliers'

export const useGetSuppliers = (
  page: number,
  limit: number,
  search: string,
  sortBy: string,
  order: 'asc' | 'desc'
) =>
  useQuery({
    queryKey: ['suppliers', page, limit, search, sortBy, order],
    queryFn: async () => {
      const pageFix = search ? 1 : page
      const res = await fetch(
        `${BASE_URL}?_page=${pageFix}&_limit=${limit}&q=${search}&_sort=${sortBy}&_order=${order}`
      )

      return {
        data: (await res.json()) as Supplier[],
        total: Number(res.headers.get('X-Total-Count'))
      }
    },
    placeholderData: (p) => p
  })

export const useAddSupplier = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (data: Omit<Supplier, 'id'>) =>
      apiFetch<Supplier>(BASE_URL, {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['suppliers'] })
  })
}

export const useUpdateSupplier = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Supplier }) =>
      apiFetch<Supplier>(`${BASE_URL}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['suppliers'] })
  })
}

export const useDeleteSupplier = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()
  
  return useMutation({
    mutationFn: (id: number) =>
      apiFetch<void>(`${BASE_URL}/${id}`, { method: 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['suppliers'] })
  })
}

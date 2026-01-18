import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { type Invoice } from './invoiceTypes'
import { useApiFetch } from '@/lib/apiFetch'

const BASE_URL = 'http://localhost:3001/invoices'

export const useGetInvoices = (
  page: number,
  limit: number,
  search: string,
  sortBy: string,
  order: 'asc' | 'desc'
) => {
  return useQuery({
    queryKey: ['invoices', page, limit, search, sortBy, order],
    queryFn: async () => {
      const res = await fetch(
        `${BASE_URL}?_page=${page}&_limit=${limit}&q=${search}&_sort=${sortBy}&_order=${order}`
      )

      if (!res.ok) throw new Error('Failed to fetch invoices')

      return {
        data: (await res.json()) as Invoice[],
        total: Number(res.headers.get('X-Total-Count'))
      }
    },
    placeholderData: (prev) => prev
  })
}

export const useAddInvoice = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (data: Omit<Invoice, 'id'>) =>
      apiFetch<Invoice>(BASE_URL, {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['invoices'] })
  })
}

export const useUpdateInvoice = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Invoice }) =>
      apiFetch<Invoice>(`${BASE_URL}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['invoices'] })
  })
}

export const useDeleteInvoice = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()
  
  return useMutation({
    mutationFn: (id: number) =>
      apiFetch<void>(`${BASE_URL}/${id}`, { method: 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['invoices'] })
  })
}

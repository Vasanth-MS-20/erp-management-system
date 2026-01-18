import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { type Customer } from './customerTypes'
import { useApiFetch } from '@/lib/apiFetch'

const BASE_URL = 'http://localhost:3001/customers'

export const useGetCustomers = (
  page: number,
  limit: number,
  search: string,
  sortBy: string,
  order: 'asc' | 'desc'
) => {
  return useQuery({
    queryKey: ['customers', page, limit, search, sortBy, order],
    queryFn: async () => {
      const pageFix = search ? 1 : page

      const res = await fetch(
        `${BASE_URL}?_page=${pageFix}&_limit=${limit}&q=${search}&_sort=${sortBy}&_order=${order}`
      )

      if (!res.ok) throw new Error('Failed to fetch customers')

      return {
        data: (await res.json()) as Customer[],
        total: Number(res.headers.get('X-Total-Count'))
      }
    },
    placeholderData: (prev) => prev
  })
}

export const useAddCustomer = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (data: Omit<Customer, 'id'>) =>
      apiFetch<Customer>(BASE_URL, {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['customers'] })
  })
}

export const useUpdateCustomer = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Customer }) =>
      apiFetch<Customer>(`${BASE_URL}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['customers'] })
  })
}

export const useDeleteCustomer = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (id: number) =>
      apiFetch<void>(`${BASE_URL}/${id}`, { method: 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['customers'] })
  })
}

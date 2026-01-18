import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { type GRN } from './grnTypes'
import { useApiFetch } from '@/lib/apiFetch'

const BASE_URL = 'http://localhost:3001/grns'

export const useGetGRNs = (
  page: number,
  limit: number,
  search: string,
  sortBy: string,
  order: 'asc' | 'desc'
) => {
  return useQuery({
    queryKey: ['grns', page, limit, search, sortBy, order],
    queryFn: async () => {
      const pageFix = search ? 1 : page

      const res = await fetch(
        `${BASE_URL}?_page=${pageFix}&_limit=${limit}&q=${search}&_sort=${sortBy}&_order=${order}`
      )

      if (!res.ok) throw new Error('Failed to fetch GRNs')

      return {
        data: (await res.json()) as GRN[],
        total: Number(res.headers.get('X-Total-Count'))
      }
    },
    placeholderData: (prev) => prev
  })
}

export const useAddGRN = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (data: Omit<GRN, 'id'>) =>
      apiFetch<GRN>(BASE_URL, {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['grns'] })
  })
}

export const useUpdateGRN = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: GRN }) =>
      apiFetch<GRN>(`${BASE_URL}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['grns'] })
  })
}

export const useDeleteGRN = () => {
  const qc = useQueryClient()
  const { apiFetch } = useApiFetch()
  
  return useMutation({
    mutationFn: (id: number) =>
      apiFetch<void>(`${BASE_URL}/${id}`, { method: 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['grns'] })
  })
}

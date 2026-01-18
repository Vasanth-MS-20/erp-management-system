import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useApiFetch } from '@/lib/apiFetch'
import { type User } from './userTypes'

const BASE_URL = 'http://localhost:3001/users'



export const useGetUsers = (
  page: number,
  limit: number,
  search: string,
  sortBy: string,
  order: 'asc' | 'desc'
) => {
  return useQuery({
    queryKey: ['users', page, limit, search, sortBy, order],
    queryFn: async () => {

      const res = await fetch(
        `${BASE_URL}?_page=${page}&_limit=${limit}&q=${search}&_sort=${sortBy}&_order=${order}`
      )

      // const params = new URLSearchParams({
      //   _page: String(page),
      //   _limit: String(limit),
      //   _sort: sortBy,
      //   _order: order,
      //   q: search,
      // })

      // const res = await fetch(`${BASE_URL}?${params}`)

      if (!res.ok) throw new Error('Failed')

      return {
        userData: await res.json(),
        total: Number(res.headers.get('X-Total-Count'))
      }
    },
    placeholderData: (prev) => prev
  })
  
}


export const useGetUserById = (id?: number) => {
  const { apiFetch } = useApiFetch()

  return useQuery({
    queryKey: ['users', id],
    queryFn: () => apiFetch<User>(`${BASE_URL}/${id}`),
    enabled: !!id
  })
}


// useCreateUser
export const useAddUser = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (data: Omit<User, 'id'>) =>
      apiFetch<User>(BASE_URL, {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
    }
  })
}

// useUpdateUser
export const useUpdateUser = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: User }) =>
      apiFetch<User>(`${BASE_URL}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
    }
  })
}

// useDeleteUser
export const useDeleteUser = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (id: number) =>
      apiFetch<void>(`${BASE_URL}/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
    }
  })
}

import { useQuery } from '@tanstack/react-query'
import { useApiFetch } from '@/lib/apiFetch'

const BASE_URL = 'http://localhost:3001'

export const useSalesChart = () => {
  const { apiFetch } = useApiFetch()

  return useQuery({
    queryKey: ['dashboard-sales-chart'],
    queryFn: async () => {
      const salesOrders = await apiFetch<any[]>(
        `${BASE_URL}/salesOrders`
      )

      return salesOrders.map(order => ({
        date: order.orderDate.slice(0, 10),
        amount: order.totalAmount
      }))
    }
  })
}

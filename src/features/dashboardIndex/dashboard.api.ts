import { useQuery } from '@tanstack/react-query'
import { useApiFetch } from '@/lib/apiFetch'

const BASE_URL = 'http://localhost:3001'

/* ======================================================
   DASHBOARD METRICS
====================================================== */

export const useDashboardMetrics = (role: string) => {
  const { apiFetch } = useApiFetch()

  return useQuery({
    queryKey: ['dashboard-metrics', role],
    queryFn: async () => {
      const [
        products,
        customers,
        salesOrders,
        purchaseOrders
      ] = await Promise.all([
        apiFetch<any[]>(`${BASE_URL}/products`),
        apiFetch<any[]>(`${BASE_URL}/customers`),
        apiFetch<any[]>(`${BASE_URL}/salesOrders`),
        apiFetch<any[]>(`${BASE_URL}/purchaseOrders`)
      ])

      return {
        totalProducts: products.length,
        totalCustomers: customers.length,
        totalSalesOrders: salesOrders.length,
        totalPurchaseOrders: purchaseOrders.length
      }
    },
    staleTime: 1000 * 60 * 5
  })
}

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useDashboardMetrics } from '@/features/dashboardIndex/dashboard.api'
import { useSalesChart } from '@/features/dashboardIndex/dashboard.charts'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts'
import { useSelector } from 'react-redux'
import type { RootState } from '@/app/store'

const Index = () => {
   const { user } = useSelector((state: RootState) => state?.auth)
   const role: string = user?.role || ''

  const { data: metrics } = useDashboardMetrics(role)
  const { data: salesChart } = useSalesChart()

  return (
    <div className="space-y-6">
      {/* ===== METRIC CARDS ===== */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {role === 'admin' && (
          <>
            <MetricCard title="Total Products" value={metrics?.totalProducts} />
            <MetricCard title="Total Customers" value={metrics?.totalCustomers} />
            <MetricCard title="Sales Orders" value={metrics?.totalSalesOrders} />
            <MetricCard title="Purchase Orders" value={metrics?.totalPurchaseOrders} />
          </>
        )}

        {role === 'sales' && (
          <>
            <MetricCard title="My Sales Orders" value={metrics?.totalSalesOrders} />
            <MetricCard title="Customers" value={metrics?.totalCustomers} />
          </>
        )}

        {role === 'purchase' && (
          <>
            <MetricCard title="Purchase Orders" value={metrics?.totalPurchaseOrders} />
          </>
        )}

        {role === 'inventory' && (
          <>
            <MetricCard title="Total Products" value={metrics?.totalProducts} />
          </>
        )}
      </div>

      {/* ===== SALES CHART ===== */}
      {(role === 'admin' || role === 'sales') && (
        <Card>
          <CardHeader>
            <CardTitle>Monthly Sales</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesChart}>
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line dataKey="amount" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default Index

/* ===== METRIC CARD ===== */

const MetricCard = ({
  title,
  value
}: {
  title: string
  value?: number
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm text-center">{title}</CardTitle>
      </CardHeader>
      <CardContent className="text-2xl font-bold text-center">
        {value ?? 0}
      </CardContent>
    </Card>
  )
}

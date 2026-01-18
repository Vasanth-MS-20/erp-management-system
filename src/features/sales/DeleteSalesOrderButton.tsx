import { Button } from '@/components/ui/button'
import { useDeleteSalesOrder } from './salesOrders.api'

export const DeleteSalesOrderButton = ({ id }: { id: number }) => {
  const { mutate, isPending } = useDeleteSalesOrder()

  return (
    <Button
      size="sm"
      variant="destructive"
      disabled={isPending}
      onClick={() => {
        if (confirm('Delete this Sales Order?')) mutate(id)
      }}
    >
      Delete
    </Button>
  )
}

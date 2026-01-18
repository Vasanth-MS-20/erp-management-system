import { Button } from '@/components/ui/button'
import { useDeletePurchaseOrder } from './purchaseOrders.api'

export const DeleteProductButton = ({ id }: { id: number }) => {
  const { mutate, isPending } = useDeletePurchaseOrder()

  return (
    <Button
      size="sm"
      variant="destructive"
      disabled={isPending}
      onClick={() => {
        if (confirm('Delete this Purchase Order?')) mutate(id)
      }}
    >
      Delete
    </Button>
  )
}

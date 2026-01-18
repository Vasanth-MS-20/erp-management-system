import { Button } from '@/components/ui/button'
import { useDeleteCustomer } from './customers.api'

export const DeleteCustomerButton = ({ id }: { id: number }) => {
  const { mutate, isPending } = useDeleteCustomer()

  return (
    <Button
      size="sm"
      variant="destructive"
      disabled={isPending}
      onClick={() => confirm('Delete customer?') && mutate(id)}
    >
      Delete
    </Button>
  )
}

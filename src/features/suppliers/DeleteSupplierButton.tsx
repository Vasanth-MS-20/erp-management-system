import { Button } from '@/components/ui/button'
import { useDeleteSupplier } from './suppliers.api'

export const DeleteSupplierButton = ({ id }: { id: number }) => {
  const { mutate, isPending } = useDeleteSupplier()

  return (
    <Button
      size="sm"
      variant="destructive"
      disabled={isPending}
      onClick={() => confirm('Delete supplier?') && mutate(id)}
    >
      Delete
    </Button>
  )
}

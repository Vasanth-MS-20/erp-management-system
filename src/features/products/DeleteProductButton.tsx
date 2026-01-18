import { Button } from '@/components/ui/button'
import { useDeleteProduct } from './products.api'

export const DeleteProductButton = ({ id }: { id: number }) => {
  const { mutate, isPending } = useDeleteProduct()

  return (
    <Button
      size="sm"
      variant="destructive"
      disabled={isPending}
      onClick={() => {
        if (confirm('Delete this product?')) mutate(id)
      }}
    >
      Delete
    </Button>
  )
}

import { Button } from '@/components/ui/button'
import { useDeleteGRN } from './grn.api'

export const DeleteGRNButton = ({ id }: { id: number }) => {
  const { mutate, isPending } = useDeleteGRN()

  return (
    <Button
      size="sm"
      variant="destructive"
      disabled={isPending}
      onClick={() => {
        if (confirm('Delete this grn?')) mutate(id)
      }}
    >
      Delete
    </Button>
  )
}

import { Button } from '@/components/ui/button'
import { useDeleteInvoice } from './invoices.api'

export const DeleteInvoiceButton = ({ id }: { id: number }) => {
  const { mutate, isPending } = useDeleteInvoice()

  return (
    <Button
      size="sm"
      variant="destructive"
      disabled={isPending}
      onClick={() => {
        if (confirm('Delete this invoice?')) mutate(id)
      }}
    >
      Delete
    </Button>
  )
}

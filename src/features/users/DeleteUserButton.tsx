import { Button } from '@/components/ui/button'
import { useDeleteUser } from './users.api'

interface Props {
  id: number
}

export const DeleteUserButton = ({ id }: Props) => {
  const { mutate, isPending } = useDeleteUser()

  return (
    <Button
      size="sm"
      variant="destructive"
      disabled={isPending}
      onClick={() => {
        if (confirm('Are you sure you want to delete this user?')) {
          mutate(id)
        }
      }}
    >
      Delete
    </Button>
  )
}

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

import type { FieldErrors } from 'react-hook-form'
import { type EditUserFormValues } from './user.schema'

import { UserForm } from './UserForm'
import { useUpdateUser } from './users.api'
import { type User } from './userTypes'

interface Props {
  user: User
}

export const EditUserModal = ({ user }: Props) => {
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useUpdateUser()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    mutate(
      { id: user.id, data: { ...user, ...values } },
      {
        onSuccess: () => setOpen(false)
      }
    )
  }

  const onError = (error: FieldErrors<EditUserFormValues>) => {
    console.error("Validation Error:", error)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          Edit
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit User</DialogTitle>
        </DialogHeader>

        <UserForm
          defaultValues={{
            name: user.name,
            email: user.email,
            role: user.role,
            department: user.department,
            status: user.status
          }}
          onSubmit={handleSubmit}
          onError={onError}
          loading={isPending}
          type='edit'
        />
      </DialogContent>
    </Dialog>
  )
}

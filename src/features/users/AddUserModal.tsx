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
import { type AddUserFormValues } from './user.schema'

import { UserForm } from './UserForm'
import { useAddUser } from './users.api'

export const AddUserModal = () => {
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useAddUser()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    mutate(
      {
        ...values,
        createdAt: new Date().toISOString()
      },
      {
        onSuccess: () => setOpen(false)
      }
    )
  }

  const onError = (error: FieldErrors<AddUserFormValues>) => {
    console.error("Validation Error:", error)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Add User</Button>
      </DialogTrigger>

      <DialogContent className='h-dvh overflow-y-auto'>
        <DialogHeader>
          <DialogTitle>Add User</DialogTitle>
        </DialogHeader>

        <UserForm
          onSubmit={handleSubmit}
          onError={onError}
          loading={isPending}
          type='add'
        />
      </DialogContent>
    </Dialog>
  )
}

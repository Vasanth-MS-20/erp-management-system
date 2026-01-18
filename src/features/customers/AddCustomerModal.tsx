import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { CustomerForm } from './CustomerForm'
import { useAddCustomer } from './customers.api'
import type { FieldErrors } from 'react-hook-form'
import { type CustomerFormValues } from './customer.schema'

export const AddCustomerModal = () => {
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useAddCustomer()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    mutate(values, {
      onSuccess: () => setOpen(false)
    })
  }
  
  const onError = (error: FieldErrors<CustomerFormValues>) => {
    console.error("Validation Error:", error)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Add Customer</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Customer</DialogTitle>
        </DialogHeader>
        <CustomerForm
          loading={isPending}
          onSubmit={handleSubmit}
          onError={onError}
        />
      </DialogContent>
    </Dialog>
  )
}

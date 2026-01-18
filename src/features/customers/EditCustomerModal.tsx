import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { CustomerForm } from './CustomerForm'
import { useUpdateCustomer } from './customers.api'
import { type Customer } from './customerTypes'
import type { FieldErrors } from 'react-hook-form'
import { type CustomerFormValues } from './customer.schema'

export const EditCustomerModal = ({ customer }: { customer: Customer }) => {
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useUpdateCustomer()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    mutate(
      { id: customer.id, data: { ...customer, ...values } },
      { onSuccess: () => setOpen(false) }
    )
  }

    const onError = (error: FieldErrors<CustomerFormValues>) => {
      console.error("Validation Error:", error)
    }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">Edit</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Customer</DialogTitle>
        </DialogHeader>
        <CustomerForm
          defaultValues={customer}
          loading={isPending}
          onSubmit={handleSubmit}
          onError={onError}
        />
      </DialogContent>
    </Dialog>
  )
}

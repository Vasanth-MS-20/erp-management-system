import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

import { SalesOrderForm } from './SalesOrderForm'
import { useAddSalesOrder } from './salesOrders.api'

import type { FieldErrors } from 'react-hook-form'
import { type SalesOrderFormValues } from './salesOrder.schema'

// import { type ProductFormValues } from './product.schema'

export const AddSalesOrderModal = () => {
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useAddSalesOrder()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    mutate(values, {
      onSuccess: () => setOpen(false)
    })
  }

  const onError = (error: FieldErrors<SalesOrderFormValues>) => {
    console.error("Validation Error:", error)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Add</Button>
      </DialogTrigger>

      <DialogContent  className='h-dvh overflow-y-auto'>
        <DialogHeader>
          <DialogTitle>Add Sales Order</DialogTitle>
        </DialogHeader>

        <SalesOrderForm onSubmit={handleSubmit} onError={onError} loading={isPending} />
      </DialogContent>
    </Dialog>
  )
}

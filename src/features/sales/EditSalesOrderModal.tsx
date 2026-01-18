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
import { useUpdateSalesOrder } from './salesOrders.api'
import { type SalesOrder } from './salesOrderTypes'

import type { FieldErrors } from 'react-hook-form'
import { type SalesOrderFormValues } from './salesOrder.schema'

export const EditSalesOrderModal = ({ sales }: { sales: SalesOrder }) => {
  // console.log(sales);
  
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useUpdateSalesOrder()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    mutate(
      { id: sales.id, data: { ...sales, ...values } },
      { onSuccess: () => setOpen(false) }
    )
  }

  const onError = (error: FieldErrors<SalesOrderFormValues>) => {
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
          <DialogTitle>Edit Product</DialogTitle>
        </DialogHeader>

        <SalesOrderForm
          defaultValues={sales}
          onSubmit={handleSubmit}
          onError={onError}
          loading={isPending}
        />
      </DialogContent>
    </Dialog>
  )
}

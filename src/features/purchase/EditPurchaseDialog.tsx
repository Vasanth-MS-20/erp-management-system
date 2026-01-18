import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

import { PurchaseForm } from './PurchaseForm'
import { useUpdatePurchaseOrder } from './purchaseOrders.api'
import { type PurchaseOrder } from './purchaseOrderTypes'

import type { FieldErrors } from 'react-hook-form'
import { type PurchaseFormValues } from './purchase.schema'

export const EditPurchaseModal = ({ purchase }: { purchase: PurchaseOrder }) => {
  // console.log(purchase);
  
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useUpdatePurchaseOrder()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    mutate(
      { id: purchase.id, data: { ...purchase, ...values } },
      { onSuccess: () => setOpen(false) }
    )
  }

  const onError = (error: FieldErrors<PurchaseFormValues>) => {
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

        <PurchaseForm
          defaultValues={purchase}
          onSubmit={handleSubmit}
          onError={onError}
          loading={isPending}
        />
      </DialogContent>
    </Dialog>
  )
}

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
import { useAddPurchaseOrder } from './purchaseOrders.api'

import type { FieldErrors } from 'react-hook-form'
import { type PurchaseFormValues } from './purchase.schema'

// import { type ProductFormValues } from './product.schema'

export const AddPurchaseModal = () => {
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useAddPurchaseOrder()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    mutate(values, {
      onSuccess: () => setOpen(false)
    })
  }

  const onError = (error: FieldErrors<PurchaseFormValues>) => {
    console.error("Validation Error:", error)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Add </Button>
      </DialogTrigger>

      <DialogContent  className='h-dvh overflow-y-auto'>
        <DialogHeader>
          <DialogTitle>Add Purchase Order</DialogTitle>
        </DialogHeader>

        <PurchaseForm onSubmit={handleSubmit} onError={onError} loading={isPending} />
      </DialogContent>
    </Dialog>
  )
}

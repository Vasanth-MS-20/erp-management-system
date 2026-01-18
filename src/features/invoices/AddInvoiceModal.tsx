import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

import { InvoiceForm } from './InvoiceForm'
import { useAddInvoice } from './invoices.api'

import type { FieldErrors } from 'react-hook-form'
import { type InvoiceFormValues } from './invoice.schema'

// import { type ProductFormValues } from './product.schema'

export const AddInvoiceModal = () => {  
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useAddInvoice()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    mutate(values, {
      onSuccess: () => setOpen(false)
    })
  }

  const onError = (error: FieldErrors<InvoiceFormValues>) => {
    console.error("Validation Error:", error)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Add</Button>
      </DialogTrigger>

      <DialogContent  className='h-dvh overflow-y-auto'>
        <DialogHeader>
          <DialogTitle>Add Invoice</DialogTitle>
        </DialogHeader>

        <InvoiceForm onSubmit={handleSubmit} onError={onError} loading={isPending} />
      </DialogContent>
    </Dialog>
  )
}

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
import { useUpdateInvoice } from './invoices.api'
import { type Invoice } from './invoiceTypes'

import type { FieldErrors } from 'react-hook-form'
import { type InvoiceFormValues } from './invoice.schema'

export const EditInvoiceModal = ({ invoice }: { invoice: Invoice }) => {
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useUpdateInvoice()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    mutate(
      { id: invoice.id, data: { ...invoice, ...values } },
      { onSuccess: () => setOpen(false) }
    )
  }

  const onError = (error: FieldErrors<InvoiceFormValues>) => {
    console.error("Validation Error:", error)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          Edit
        </Button>
      </DialogTrigger>

      <DialogContent  className='h-dvh overflow-y-auto'>
        <DialogHeader>
          <DialogTitle>Edit Invoice</DialogTitle>
        </DialogHeader>

        <InvoiceForm
          defaultValues={invoice}
          onSubmit={handleSubmit}
          onError={onError}
          loading={isPending}
        />
      </DialogContent>
    </Dialog>
  )
}

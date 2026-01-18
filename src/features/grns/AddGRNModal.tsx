import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

import { GRNForm } from './GRNForm'
import { useAddGRN } from './grn.api'

import type { FieldErrors } from 'react-hook-form'
import { type GRNFormValues } from './grn.schema'

// import { type ProductFormValues } from './product.schema'

export const AddGRNModal = () => {  
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useAddGRN()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    mutate(values, {
      onSuccess: () => setOpen(false)
    })
  }

  const onError = (error: FieldErrors<GRNFormValues>) => {
    console.error("Validation Error:", error)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Add</Button>
      </DialogTrigger>

      <DialogContent  className='h-dvh overflow-y-auto'>
        <DialogHeader>
          <DialogTitle>Add GRN</DialogTitle>
        </DialogHeader>

        <GRNForm onSubmit={handleSubmit} onError={onError} loading={isPending} />
      </DialogContent>
    </Dialog>
  )
}

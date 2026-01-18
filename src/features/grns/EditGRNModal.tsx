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
import { useUpdateGRN } from './grn.api'
import { type GRN } from './grnTypes'

import type { FieldErrors } from 'react-hook-form'
import { type GRNFormValues } from './grn.schema'

export const EditGRNModal = ({ grn }: { grn: GRN }) => {
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useUpdateGRN()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    mutate(
      { id: grn.id, data: { ...grn, ...values } },
      { onSuccess: () => setOpen(false) }
    )
  }

  const onError = (error: FieldErrors<GRNFormValues>) => {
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
          <DialogTitle>Edit GRN</DialogTitle>
        </DialogHeader>

        <GRNForm
          defaultValues={grn}
          onSubmit={handleSubmit}
          onError={onError}
          loading={isPending}
        />
      </DialogContent>
    </Dialog>
  )
}

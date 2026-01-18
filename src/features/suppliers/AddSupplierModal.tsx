import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { SupplierForm } from './SupplierForm'
import { useAddSupplier } from './suppliers.api'
import type { FieldErrors } from 'react-hook-form'
import { type SupplierFormValues } from './supplier.schema'

export const AddSupplierModal = () => {
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useAddSupplier()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    mutate(values, {
      onSuccess: () => setOpen(false)
    })
  }
  
  const onError = (error: FieldErrors<SupplierFormValues>) => {
    console.error("Validation Error:", error)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Add Supplier</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Supplier</DialogTitle>
        </DialogHeader>
        <SupplierForm
          loading={isPending}
          onSubmit={handleSubmit}
          onError={onError}
        />
      </DialogContent>
    </Dialog>
  )
}

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { SupplierForm } from './SupplierForm'
import { useUpdateSupplier } from './suppliers.api'
import { type Supplier } from './supplierTypes'
import type { FieldErrors } from 'react-hook-form'
import { type SupplierFormValues } from './supplier.schema'

export const EditSupplierModal = ({ supplier }: { supplier: Supplier }) => {
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useUpdateSupplier()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    mutate(
      { id: supplier.id, data: { ...supplier, ...values } },
      { onSuccess: () => setOpen(false) }
    )
  }

    const onError = (error: FieldErrors<SupplierFormValues>) => {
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
        <SupplierForm
          defaultValues={supplier}
          loading={isPending}
          onSubmit={handleSubmit}
          onError={onError}
        />
      </DialogContent>
    </Dialog>
  )
}

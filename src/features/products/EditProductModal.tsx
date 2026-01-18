import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

import { ProductForm } from './ProductForm'
import { useUpdateProduct } from './products.api'
import { type Product } from './productTypes'

import type { FieldErrors } from 'react-hook-form'
import { type ProductFormValues } from './product.schema'

export const EditProductModal = ({ product }: { product: Product }) => {
  const [open, setOpen] = useState(false)
  const { mutate, isPending } = useUpdateProduct()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    mutate(
      { id: product.id, data: { ...product, ...values } },
      { onSuccess: () => setOpen(false) }
    )
  }

  const onError = (error: FieldErrors<ProductFormValues>) => {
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

        <ProductForm
          defaultValues={product}
          onSubmit={handleSubmit}
          onError={onError}
          loading={isPending}
        />
      </DialogContent>
    </Dialog>
  )
}

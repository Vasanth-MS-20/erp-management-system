import { useForm, type SubmitErrorHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { supplierSchema, type SupplierFormValues } from './supplier.schema'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Form, FormField, FormItem, FormLabel, FormControl
} from '@/components/ui/form'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select'

type Props = {
  defaultValues?: Partial<SupplierFormValues>
  onSubmit: (v: SupplierFormValues) => void
  onError?: SubmitErrorHandler<SupplierFormValues>
  loading?: boolean
}

export const SupplierForm = ({
  defaultValues,
  onSubmit,
  onError: onErr,
  loading
}: Props) => {
  const form = useForm<SupplierFormValues>({
    resolver: zodResolver(supplierSchema),
    defaultValues: { status: 'active', ...defaultValues }
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit, onErr)} className="space-y-4">
        <FormField name="name" control={form.control} render={({ field }) => (
          <FormItem>
            <FormLabel>Supplier Name</FormLabel>
            <FormControl><Input {...field} /></FormControl>
          </FormItem>
        )} />

        <FormField name="contactPerson" control={form.control} render={({ field }) => (
          <FormItem>
            <FormLabel>Contact Person</FormLabel>
            <FormControl><Input {...field} /></FormControl>
          </FormItem>
        )} />

        <FormField name="email" control={form.control} render={({ field }) => (
          <FormItem>
            <FormLabel>Email</FormLabel>
            <FormControl><Input {...field} /></FormControl>
          </FormItem>
        )} />

        <FormField name="category" control={form.control} render={({ field }) => (
          <FormItem>
            <FormLabel>Category</FormLabel>
            <FormControl><Input {...field} /></FormControl>
          </FormItem>
        )} />

        <FormField name="status" control={form.control} render={({ field }) => (
          <FormItem>
            <FormLabel>Status</FormLabel>
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </FormItem>
        )} />

        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save'}
        </Button>
        
      </form>
    </Form>
  )
}

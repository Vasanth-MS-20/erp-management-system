import {
  useForm,
  useFieldArray,
  type SubmitErrorHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { grnSchema, type GRNFormValues } from "./grn.schema";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
} from "@/components/ui/form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Props {
  defaultValues?: Partial<GRNFormValues>;
  onSubmit: (values: GRNFormValues) => void;
  onError?: SubmitErrorHandler<GRNFormValues>;
  loading?: boolean;
}

export const GRNForm = ({
  defaultValues,
  onSubmit,
  onError: onErr,
  loading,
}: Props) => {
  const form = useForm<GRNFormValues>({
    resolver: zodResolver(grnSchema),
    defaultValues,
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "items",
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit, onErr)} className="space-y-4">
        <FormField
          name="grnNumber"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>GRN Number</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          name="supplierId"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Supplier Id</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          name="supplierName"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Supplier Name</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          name="receivedBy"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Received By</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          name="receivedDate"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Received Date</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          name="warehouseLocation"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Warehouse Location</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </FormItem>
          )}
        />

        <div className="space-y-2">
          <h3 className="font-medium">Items</h3>

          {fields.map((item, index) => (
            <div key={item.id} className="grid grid-cols-3 gap-2">
              <Input
                placeholder="Product Name"
                {...form.register(`items.${index}.productName`)}
              />
              <Input
                type="number"
                placeholder="Received Qty"
                {...form.register(`items.${index}.receivedQuantity`, {
                  valueAsNumber: true,
                })}
              />
              <Button
                type="button"
                variant="destructive"
                onClick={() => remove(index)}
              >
                Remove
              </Button>
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            onClick={() =>
              append({
                productId: 0,
                sku: "",
                productName: "",
                orderedQuantity: 0,
                receivedQuantity: 0,
                acceptedQuantity: 0,
                rejectedQuantity: 0,
                rejectionReason: "",
                unitCost: 0,
              })
            }
          >
            Add Item
          </Button>
        </div>

        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save GRN"}
        </Button>
      </form>
    </Form>
  );
};

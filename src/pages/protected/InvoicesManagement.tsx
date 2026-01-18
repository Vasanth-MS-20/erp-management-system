import { useState } from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { type Invoice } from "@/features/invoices/invoiceTypes";
import { useGetInvoices } from "@/features/invoices/invoices.api";
import { DataTable } from "@/components/common/DataTable";
import { AddInvoiceModal } from "@/features/invoices/AddInvoiceModal";
import { EditInvoiceModal } from "@/features/invoices/EditInvoiceModal";
import { DeleteInvoiceButton } from "@/features/invoices/DeleteInvoiceButton";
import { DownloadInvoicePdfButton } from "@/features/invoices/DownloadInvoicePdfButton";
import { useDebounceSearch } from "@/hooks/useDebounceSearch";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PermissionGate } from "@/auth/PermissionGate";

const InvoicesManagement = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(4);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState<"asc" | "desc">("desc");

  const debouncedSearch = useDebounceSearch(search, 500);

  const { data } = useGetInvoices(page, limit, debouncedSearch, sortBy, order);

  const columns: ColumnDef<Invoice>[] = [
    { accessorKey: "invoiceNumber", header: "Invoice #" },
    { accessorKey: "customerName", header: "Customer" },
    { accessorKey: "totalAmount", header: "Total" },
    { accessorKey: "status", header: "Status" },
  ];

  return (
    <>
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-2xl font-semibold">Invoice Management</h1>
        <AddInvoiceModal />
      </div>

      <DataTable
        columns={columns}
        data={data?.data ?? []}
        total={data?.total ?? 0}
        page={page}
        limit={limit}
        order={order}
        setOrder={setOrder}
        onPageChange={setPage}
        onSearch={setSearch}
        onSort={(c, o) => {
          setSortBy(c);
          setOrder(o);
        }}
        actions={(row) => (
          <div className="flex gap-2">
            <PermissionGate permission="invoice:update">
              <EditInvoiceModal invoice={row} />
            </PermissionGate>
            <PermissionGate permission="invoice:delete">
              <DeleteInvoiceButton id={row.id} />
            </PermissionGate>
            <PermissionGate permission="invoice:read">
              <DownloadInvoicePdfButton invoice={row} />
            </PermissionGate>
          </div>
        )}
      />

      <div className='flex gap-3 items-center mt-5'>
         {/* <label >Select limit</label> */}
         <Select
            value={String(limit)}
            onValueChange={(value) => setLimit(Number(value))}
          >
            <SelectTrigger>
              <SelectValue>
                <b>Rows:</b> {limit}
              </SelectValue>
            </SelectTrigger>

            <SelectContent>
              <SelectGroup>
                <SelectLabel>Select Limit:</SelectLabel>
                <SelectItem value="4">4</SelectItem>
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="10">10</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
      </div>
    </>
  );
};

export default InvoicesManagement;

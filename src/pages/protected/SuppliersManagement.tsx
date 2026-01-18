import { useState } from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { type Supplier } from "@/features/suppliers/supplierTypes";
import { useGetSuppliers } from "@/features/suppliers/suppliers.api";
import { DataTable } from "@/components/common/DataTable";
import { AddSupplierModal } from "@/features/suppliers/AddSupplierModal";
import { EditSupplierModal } from "@/features/suppliers/EditSupplierModal";
import { DeleteSupplierButton } from "@/features/suppliers/DeleteSupplierButton";
import { useDebounceSearch } from "@/hooks/useDebounceSearch";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PermissionGate } from "@/auth/PermissionGate";

const SuppliersManagement = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(4);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState<"asc" | "desc">("desc");

  const debouncedSearch = useDebounceSearch(search, 500);

  const { data } = useGetSuppliers(page, limit, debouncedSearch, sortBy, order);

  const columns: ColumnDef<Supplier>[] = [
    { accessorKey: "name", header: "Supplier" },
    { accessorKey: "contactPerson", header: "Contact" },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "category", header: "Category" },
    { accessorKey: "status", header: "Status" },
  ];

  return (
    <>
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-2xl font-semibold">Supplier Management</h1>
        <AddSupplierModal />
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
            <PermissionGate permission="supplier:update">
              <EditSupplierModal supplier={row} />
            </PermissionGate>
            <PermissionGate permission="supplier:delete">
              <DeleteSupplierButton id={row.id} />
            </PermissionGate>
          </div>
        )}
      />

      <div className="flex gap-3 items-center mt-5">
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

export default SuppliersManagement;

import { useState } from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { type SalesOrder } from "@/features/sales/salesOrderTypes";
import { useGetSalesOrders } from "@/features/sales/salesOrders.api";
import { DataTable } from "@/components/common/DataTable";
import { AddSalesOrderModal } from "@/features/sales/AddSalesOrderModal";
import { EditSalesOrderModal } from "@/features/sales/EditSalesOrderModal";
import { DeleteSalesOrderButton } from "@/features/sales/DeleteSalesOrderButton";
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

const SalesOrdersManagement = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(4);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState<"asc" | "desc">("desc");

  const debouncedSearch = useDebounceSearch(search, 500);

  const { data } = useGetSalesOrders(
    page,
    limit,
    debouncedSearch,
    sortBy,
    order
  );

  const columns: ColumnDef<SalesOrder>[] = [
    { accessorKey: "orderNumber", header: "Order #" },
    { accessorKey: "customerName", header: "Customer" },
    { accessorKey: "status", header: "Status" },
    { accessorKey: "totalAmount", header: "Total" },
  ];

  return (
    <>
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-2xl font-semibold">Sales Orders Management</h1>
        <AddSalesOrderModal />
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
          <>
            <PermissionGate permission="sales:update">
              <EditSalesOrderModal sales={row} />
            </PermissionGate>
            <PermissionGate permission="sales:delete">
              <DeleteSalesOrderButton id={row.id} />
            </PermissionGate>
          </>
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

export default SalesOrdersManagement;

import { useState } from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { type PurchaseOrder } from "@/features/purchase/purchaseOrderTypes";
import { useGetPurchaseOrders } from "@/features/purchase/purchaseOrders.api";
import { DataTable } from "@/components/common/DataTable";
import { AddPurchaseModal } from "@/features/purchase/AddPurchaseModal";
import { EditPurchaseModal } from "@/features/purchase/EditPurchaseDialog";
import { DeleteProductButton } from "@/features/purchase/DeletePurchaseButton";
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

const PurchaseManagement = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(4);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState<"asc" | "desc">("desc");

  const debouncedSearch = useDebounceSearch(search, 500);

  const { data } = useGetPurchaseOrders(
    page,
    limit,
    debouncedSearch,
    sortBy,
    order
  );

  const columns: ColumnDef<PurchaseOrder>[] = [
    { accessorKey: "supplierName", header: "Supplier" },
    { accessorKey: "orderNumber", header: "Order Name" },
    { accessorKey: "orderDate", header: "Date" },
    { accessorKey: "totalAmount", header: "Amount" },
    { accessorKey: "status", header: "Status" },
  ];

  return (
    <>
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-2xl font-semibold">Purchase Orders Management</h1>
        <AddPurchaseModal />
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
            <PermissionGate permission="purchase:update">
              <EditPurchaseModal purchase={row} />
            </PermissionGate>
            <PermissionGate permission="purchase:delete">
              <DeleteProductButton id={row.id} />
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

export default PurchaseManagement;

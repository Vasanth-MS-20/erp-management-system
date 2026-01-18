import { useState } from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { type GRN } from "@/features/grns/grnTypes";
import { useGetGRNs } from "@/features/grns/grn.api";
import { DataTable } from "@/components/common/DataTable";
import { EditGRNModal } from "@/features/grns/EditGRNModal";
import { DeleteGRNButton } from "@/features/grns/DeleteGRNButton";
import { useDebounceSearch } from "@/hooks/useDebounceSearch";
import { AddGRNModal } from "@/features/grns/AddGRNModal";

import { DownloadGRNPdfButton } from "@/features/grns/DownloadGRNPdfButton";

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

const GRNManagement = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(4);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState<"asc" | "desc">("desc");

  const debouncedSearch = useDebounceSearch(search, 500);

  const { data } = useGetGRNs(page, limit, debouncedSearch, sortBy, order);

  const columns: ColumnDef<GRN>[] = [
    { accessorKey: "grnNumber", header: "GRN No" },
    { accessorKey: "supplierName", header: "Supplier" },
    { accessorKey: "receivedDate", header: "Received Date" },
    { accessorKey: "status", header: "Status" },
  ];

  return (
    <>
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-2xl font-semibold">Goods Receipt Notes</h1>
        <AddGRNModal />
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
            <PermissionGate permission="grn:update">
              <EditGRNModal grn={row} />
            </PermissionGate>
            <PermissionGate permission="grn:delete">
              <DeleteGRNButton id={row.id} />
            </PermissionGate>
            <PermissionGate permission="grn:read">
              <DownloadGRNPdfButton grn={row} />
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

export default GRNManagement;

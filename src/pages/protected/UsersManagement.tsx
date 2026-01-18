import { useState } from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { useGetUsers } from "@/features/users/users.api";
import { type User } from "@/features/users/userTypes";
import { DataTable } from "@/components/common/DataTable";
import { EditUserModal } from "@/features/users/EditUserModal";
import { DeleteUserButton } from "@/features/users/DeleteUserButton";
import { AddUserModal } from "@/features/users/AddUserModal";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useDebounceSearch } from "@/hooks/useDebounceSearch";
import { PermissionGate } from "@/auth/PermissionGate";

const columns: ColumnDef<User>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "role", header: "Role" },
  { accessorKey: "department", header: "Department" },
  { accessorKey: "status", header: "Status" },
];

const UsersPage = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(4);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState<"asc" | "desc">("desc");

  const debouncedSearch = useDebounceSearch(search, 500);

  const { data } = useGetUsers(page, limit, debouncedSearch, sortBy, order);

  return (
    <>
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-2xl font-semibold">Users Management</h1>
        <AddUserModal />
      </div>

      <DataTable
        columns={columns}
        data={data?.userData ?? []}
        total={data?.total ?? 0}
        page={page}
        limit={limit}
        order={order}
        setOrder={setOrder}
        onPageChange={setPage}
        onSearch={(value) => {
          setSearch(value);
          setPage(1);
        }}
        onSort={(col, ord) => {
          setSortBy(col);
          setOrder(ord);
          setPage(1);
        }}
        actions={(row) => (
          <div className="flex gap-2">
            <PermissionGate permission="user:update">
              <EditUserModal user={row} />
            </PermissionGate>
            <PermissionGate permission="user:delete">
              <DeleteUserButton id={row.id} />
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

export default UsersPage;

import { useState } from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { type Product } from "@/features/products/productTypes";
import { useGetProducts } from "@/features/products/products.api";

import { DataTable } from "@/components/common/DataTable";
import { EditProductModal } from "@/features/products/EditProductModal";
import { AddProductModal } from "@/features/products/AddProductModal";
import { DeleteProductButton } from "@/features/products/DeleteProductButton";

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

const ProductsTable = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(4);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState<"asc" | "desc">("desc");

  const debouncedSearch = useDebounceSearch(search, 500);

  const { data } = useGetProducts(page, limit, debouncedSearch, sortBy, order);

  const columns: ColumnDef<Product>[] = [
    { accessorKey: "sku", header: "SKU" },
    { accessorKey: "title", header: "Product" },
    { accessorKey: "category", header: "Category" },
    { accessorKey: "price", header: "Price" },
    { accessorKey: "stock", header: "Stock" },
  ];

  return (
    <>
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-2xl font-semibold">Products Management</h1>
        <AddProductModal />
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
        onSort={(col, ord) => {
          setSortBy(col);
          setOrder(ord);
        }}
        actions={(row) => (
          <div className="flex gap-2">
            <PermissionGate permission="product:update">
              <EditProductModal product={row} />
            </PermissionGate>
            <PermissionGate permission="product:delete">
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

export default ProductsTable;

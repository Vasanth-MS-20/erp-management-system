/* types -> api data with URLSearchParams -> getColumns -> Table component (states: page, limit..., ) */
/* flow: states -> api  */

import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  type SortingState,
  useReactTable
} from '@tanstack/react-table'
import { useState, type Dispatch, type SetStateAction } from 'react'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface DataTableProps<TData> {
  columns: ColumnDef<TData>[]
  data: TData[]
  total: number
  page: number
  limit: number
  order: 'asc' | 'desc',
  setOrder: Dispatch<SetStateAction<'asc' | 'desc'>>
  onPageChange: (page: number) => void
  onSearch: (value: string) => void
  onSort: (column: string, order: 'asc' | 'desc') => void
  actions?: (row: TData) => React.ReactNode
}

export function DataTable<TData>({
  columns,
  data,
  total,
  page,
  limit,
  order,
  setOrder,
  onPageChange,
  onSearch,
  onSort,
  actions
}: DataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([])

  // console.log(page, total);

  const table = useReactTable({   // eslint-disable-line
    data,
    columns,
    state: { sorting },
    onSortingChange: (updater) => {
      const nextSorting =
        typeof updater === 'function' ? updater(sorting) : updater

      setSorting(nextSorting)

      if (nextSorting.length > 0) {
        const { id, desc } = nextSorting[0]
        onSort(id, desc ? 'desc' : 'asc')
      }
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel()
  })

  const totalPages = Math.ceil(total / limit)

  return (
    <div className="space-y-4">

      <div className='flex gap-5'>
        {/* 🔍 SEARCH */}
        <Input
          placeholder="Search..."
          onChange={(e) => onSearch(e.target.value)}
          className="max-w-sm"
        />

        <Select
            value={order}
            onValueChange={(value: 'asc' | 'desc') => setOrder(value)}
          >
          <SelectTrigger>
            <SelectValue>
                <b>Order:</b> {order.toUpperCase()}
              </SelectValue>
            </SelectTrigger>

            <SelectContent>
              <SelectGroup>
                <SelectLabel>Select Limit:</SelectLabel>
                <SelectItem value="asc">Asc</SelectItem>
                <SelectItem value="desc">Desc</SelectItem>
              </SelectGroup>
            </SelectContent>
        </Select>
      </div>


      {/* 📊 TABLE */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="cursor-pointer"
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </TableHead>
                ))}
                {actions && <TableHead>Actions</TableHead>}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                  {actions && (
                    <TableCell>{actions(row.original)}</TableCell>
                  )}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length + 1}
                  className="text-center"
                >
                  No data found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* ⏮️ PAGINATION */}
      <div className="flex justify-between items-center">
        <Button
          variant="outline"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </Button>

        <span>
          Page {page} of {totalPages || 1}
        </span>

        <Button
          variant="outline"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  )
}

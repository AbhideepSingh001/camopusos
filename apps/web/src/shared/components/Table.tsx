import type { ReactNode } from "react";
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../lib/cn";

/**
 * Table
 * -----
 * Sticky header, optional sortable columns, optional pagination footer.
 * Deliberately generic — pass typed columns + rows, render cells yourself.
 *
 * Usage:
 *   <Table
 *     columns={[
 *       { key: "name", label: "Name", sortable: true },
 *       { key: "email", label: "Email" },
 *     ]}
 *     data={students}
 *     renderCell={(row, key) => row[key]}
 *     sortKey={sortKey}
 *     sortDirection={sortDirection}
 *     onSort={(key) => handleSort(key)}
 *     pagination={{ page, pageSize, totalItems, onPageChange: setPage }}
 *   />
 */
export interface Column<T> {
  key: keyof T & string;
  label: string;
  sortable?: boolean;
}

export interface PaginationProps {
  page: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}

export interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  renderCell: (row: T, key: keyof T & string) => ReactNode;
  striped?: boolean;
  sortKey?: string;
  sortDirection?: "asc" | "desc";
  onSort?: (key: string) => void;
  pagination?: PaginationProps;
}

export function Table<T extends { id: string | number }>({
  columns,
  data,
  renderCell,
  striped = false,
  sortKey,
  sortDirection,
  onSort,
  pagination,
}: TableProps<T>) {
  const totalPages = pagination ? Math.ceil(pagination.totalItems / pagination.pageSize) : 1;

  return (
    <div className="overflow-hidden rounded-lg border border-neutral-200">
      {/* Horizontally scrollable on small screens, never squished (design system rule 7) */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-neutral-50">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "border-b border-neutral-200 px-4 py-3 text-left font-semibold text-neutral-600",
                    col.sortable && "cursor-pointer select-none hover:text-neutral-900"
                  )}
                  onClick={() => col.sortable && onSort?.(col.key)}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    {col.sortable && sortKey === col.key && (
                      sortDirection === "asc" ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr
                key={row.id}
                className={cn(
                  "border-b border-neutral-100 last:border-0",
                  striped && i % 2 === 1 && "bg-neutral-50"
                )}
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3 text-neutral-900">
                    {renderCell(row, col.key)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagination && (
        <div className="flex items-center justify-between border-t border-neutral-200 px-4 py-3">
          <p className="text-xs text-neutral-600">
            Showing {(pagination.page - 1) * pagination.pageSize + 1}–
            {Math.min(pagination.page * pagination.pageSize, pagination.totalItems)} of {pagination.totalItems}
          </p>
          <div className="flex items-center gap-2">
            <button
              className="rounded-md p-1.5 text-neutral-600 hover:bg-neutral-100 disabled:pointer-events-none disabled:opacity-40"
              onClick={() => pagination.onPageChange(pagination.page - 1)}
              disabled={pagination.page <= 1}
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-xs text-neutral-600">
              Page {pagination.page} of {totalPages || 1}
            </span>
            <button
              className="rounded-md p-1.5 text-neutral-600 hover:bg-neutral-100 disabled:pointer-events-none disabled:opacity-40"
              onClick={() => pagination.onPageChange(pagination.page + 1)}
              disabled={pagination.page >= totalPages}
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
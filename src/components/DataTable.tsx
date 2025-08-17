import React from "react";
import cn from "classnames";

export type SortDir = "asc" | "desc";

export interface Column<T extends Record<string, any>> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
}

export interface DataTableProps<T extends Record<string, any>> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  emptyMessage?: string;
  selectionMode?: "single" | "multiple";
  rowKey?: (row: T, index: number) => string;
}

function compare(a: any, b: any): number {
  if (a == null && b == null) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b));
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
  emptyMessage = "No data",
  selectionMode = "multiple",
  rowKey,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = React.useState<keyof T | undefined>(undefined);
  const [sortDir, setSortDir] = React.useState<SortDir>("asc");
  const [selectedKeys, setSelectedKeys] = React.useState<Set<string>>(
    new Set()
  );

  const keyFor = (row: T, index: number) =>
    rowKey?.(row, index) ?? `${index}`;

  const sortedData = React.useMemo(() => {
    if (!sortKey) return data;
    const cloned = [...data];
    cloned.sort((r1, r2) => {
      const v1 = r1[sortKey!];
      const v2 = r2[sortKey!];
      const res = compare(v1, v2);
      return sortDir === "asc" ? res : -res;
    });
    return cloned;
  }, [data, sortKey, sortDir]);

  const toggleSort = (key: keyof T) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const allKeys = sortedData.map((r, i) => keyFor(r, i));
  const allSelected =
    allKeys.length > 0 && allKeys.every((k) => selectedKeys.has(k));

  const onToggleAll = () => {
    setSelectedKeys((prev) => {
      const next = new Set(prev);
      if (allSelected) {
        allKeys.forEach((k) => next.delete(k));
      } else {
        allKeys.forEach((k) => next.add(k));
      }
      onRowSelect?.(
        sortedData.filter((_, i) => next.has(keyFor(sortedData[i], i)))
      );
      return next;
    });
  };

  const onToggleRow = (row: T, index: number) => {
    const k = keyFor(row, index);
    setSelectedKeys((prev) => {
      let next = new Set(prev);
      if (selectionMode === "single") {
        next = new Set();
        next.add(k);
      } else {
        if (next.has(k)) next.delete(k);
        else next.add(k);
      }
      onRowSelect?.(
        sortedData.filter((_, i) => next.has(keyFor(sortedData[i], i)))
      );
      return next;
    });
  };

  return (
    <div className="w-full overflow-x-auto">
      {loading && (
        <div
          role="status"
          aria-live="polite"
          className="mb-2 text-sm text-gray-600"
        >
          Loading…
        </div>
      )}
      <table
        role="table"
        aria-busy={loading || undefined}
        className="min-w-full border-separate border-spacing-0 rounded-lg bg-white shadow ring-1 ring-gray-200"
      >
        <thead className="bg-gray-50">
          <tr>
            {selectable && (
              <th
                scope="col"
                className="sticky left-0 z-10 bg-gray-50 px-3 py-2 text-left text-xs font-semibold text-gray-700"
              >
                <input
                  type="checkbox"
                  aria-label="Select all rows"
                  checked={allSelected}
                  onChange={onToggleAll}
                />
              </th>
            )}
            {columns.map((col) => {
              const isSorted = sortKey === col.dataIndex;
              const ariaSort = isSorted
                ? sortDir === "asc"
                  ? "ascending"
                  : "descending"
                : "none";
              return (
                <th
                  key={col.key}
                  scope="col"
                  role="columnheader"
                  aria-sort={ariaSort as any}
                  className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gray-700"
                >
                  <button
                    type="button"
                    className={cn(
                      "inline-flex items-center gap-1",
                      col.sortable ? "cursor-pointer" : "cursor-default"
                    )}
                    onClick={() =>
                      col.sortable && toggleSort(col.dataIndex as keyof T)
                    }
                    aria-label={
                      col.sortable ? `Sort by ${col.title}` : undefined
                    }
                  >
                    <span>{col.title}</span>
                    {col.sortable && (
                      <span aria-hidden="true" className="text-gray-400">
                        {isSorted
                          ? sortDir === "asc"
                            ? "▲"
                            : "▼"
                          : "↕"}
                      </span>
                    )}
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody>
          {sortedData.length === 0 && !loading && (
            <tr>
              <td
                colSpan={(selectable ? 1 : 0) + columns.length}
                className="px-4 py-8 text-center text-sm text-gray-600"
              >
                {emptyMessage}
              </td>
            </tr>
          )}

          {sortedData.map((row, idx) => {
            const k = keyFor(row, idx);
            const selected = selectedKeys.has(k);
            return (
              <tr
                key={k}
                className={cn(
                  "border-t border-gray-100",
                  selected && "bg-blue-50/50"
                )}
              >
                {selectable && (
                  <td className="sticky left-0 z-10 bg-white px-3 py-2">
                    <input
                      type="checkbox"
                      aria-label={`Select row ${idx + 1}`}
                      checked={selected}
                      onChange={() => onToggleRow(row, idx)}
                    />
                  </td>
                )}
                {columns.map((col) => {
                  const cellValue = row[col.dataIndex];
                  return (
                    <td
                      key={col.key}
                      className="px-4 py-2 text-sm text-gray-800"
                    >
                      {col.render
                        ? col.render(cellValue, row)
                        : (cellValue as any)?.toString?.() ?? ""}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ✅ also add default export
export default DataTable;

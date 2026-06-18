import { cn } from '../../lib/utils';

export interface TableColumn<T> {
  /** Unique key (also used to access row data) */
  key: keyof T | string;
  /** Column header label */
  header: React.ReactNode;
  /** Custom cell renderer */
  cell?: (row: T, index: number) => React.ReactNode;
  /** Alignment */
  align?: 'left' | 'center' | 'right';
  /** Width hint */
  width?: string;
}

export interface TableProps<T> {
  /** Column definitions */
  columns: TableColumn<T>[];
  /** Data rows */
  data: T[];
  /** Row key extractor */
  getRowKey?: (row: T, index: number) => string | number;
  /** Empty state content */
  emptyState?: React.ReactNode;
  /** Additional className for the table wrapper */
  className?: string;
  /** Caption for accessibility */
  caption?: string;
}

const alignClass = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

export function Table<T extends Record<string, unknown>>({
  columns,
  data,
  getRowKey,
  emptyState,
  className,
  caption,
}: TableProps<T>) {
  return (
    <div
      className={cn(
        'w-full overflow-x-auto rounded-[var(--radius-lg)]',
        'border border-[var(--border-color)]',
        className
      )}
    >
      <table className="w-full text-sm border-collapse">
        {caption && (
          <caption className="sr-only">{caption}</caption>
        )}

        <thead>
          <tr className="border-b border-[var(--border-color)] bg-[var(--bg)]">
            {columns.map((col) => (
              <th
                key={String(col.key)}
                scope="col"
                style={{ width: col.width }}
                className={cn(
                  'h-9 px-4 text-xs font-[600] text-[var(--muted)] uppercase tracking-wider',
                  alignClass[col.align ?? 'left']
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="py-12 text-center text-sm text-[var(--muted)]"
              >
                {emptyState ?? 'No data available.'}
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr
                key={getRowKey ? getRowKey(row, i) : i}
                className={cn(
                  'border-b border-[var(--border-color)] last:border-0',
                  'bg-[var(--surface)] hover:bg-[var(--bg)]',
                  'transition-colors duration-100'
                )}
              >
                {columns.map((col) => (
                  <td
                    key={String(col.key)}
                    className={cn(
                      'h-12 px-4 text-[var(--ink)]',
                      alignClass[col.align ?? 'left']
                    )}
                  >
                    {col.cell
                      ? col.cell(row, i)
                      : (row[col.key as keyof T] as React.ReactNode)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

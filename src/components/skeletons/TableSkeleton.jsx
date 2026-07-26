import { Skeleton } from "@heroui/react";

export default function TableSkeleton({ rows = 5, columns = 4 }) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-xl">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-slate-200">
            {Array.from({ length: columns }).map((_, i) => (
              <th key={i} className="p-5">
                <Skeleton className="h-4 w-20 rounded-md" />
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {Array.from({ length: rows }).map((_, row) => (
            <tr key={row} className="border-b border-slate-100">
              {Array.from({ length: columns }).map((_, col) => (
                <td key={col} className="p-5">
                  <Skeleton className="h-6 w-full rounded-md" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

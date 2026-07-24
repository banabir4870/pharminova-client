import React from "react";
import { Skeleton, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/react";

export default function TableSkeleton({ rows = 5, columns = 4 }) {
  const rowArray = Array.from({ length: rows });
  const colArray = Array.from({ length: columns });

  return (
    <div className="w-full overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-xl">
      <Table aria-label="Loading skeleton table" removeWrapper>
        <TableHeader>
          {colArray.map((_, index) => (
            <TableColumn key={`th-${index}`}>
              <Skeleton className="h-4 w-20 rounded-md" />
            </TableColumn>
          ))}
        </TableHeader>
        <TableBody>
          {rowArray.map((_, rowIndex) => (
            <TableRow key={`tr-${rowIndex}`}>
              {colArray.map((_, colIndex) => (
                <TableCell key={`td-${rowIndex}-${colIndex}`}>
                  <Skeleton className="h-6 w-3/4 rounded-md" />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

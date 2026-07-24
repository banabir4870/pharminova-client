import React from "react";
import { Skeleton } from "@heroui/react";

export default function MedicineCardSkeleton() {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Image Skeleton */}
      <div className="relative aspect-square w-full overflow-hidden bg-slate-50 p-4">
        <Skeleton className="h-full w-full rounded-2xl" />
        
        {/* Badges Skeleton */}
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between">
          <Skeleton className="h-4 w-20 rounded-md" />
          <Skeleton className="h-4 w-12 rounded-md" />
        </div>

        {/* Title */}
        <Skeleton className="mb-2 h-6 w-3/4 rounded-md" />
        {/* Brand */}
        <Skeleton className="mb-4 h-4 w-1/2 rounded-md" />

        {/* Divider */}
        <div className="my-4 h-px w-full bg-slate-100" />

        <div className="mt-auto flex flex-col gap-4">
          <div className="flex items-center justify-between">
            {/* Price Skeleton */}
            <div className="flex flex-col gap-1">
              <Skeleton className="h-6 w-20 rounded-md" />
              <Skeleton className="h-3 w-16 rounded-md" />
            </div>
            {/* Stock Skeleton */}
            <Skeleton className="h-4 w-24 rounded-md" />
          </div>

          <div className="my-4 h-px w-full bg-slate-100" />

          {/* Action Button Skeleton */}
          <Skeleton className="h-12 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}

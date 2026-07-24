"use client";

import { useMemo } from "react";



import MedicineCard from "./MedicineCard";
import MedicineCardSkeleton from "../skeletons/MedicineCardSkeleton";
import { Label, ListBox, Select } from "@heroui/react";

// =====================================================

const sortOptions = [
    {
        key: "default",
        label: "Default",
    },
    {
        key: "rating",
        label: "Highest Rating",
    },
    {
        key: "low",
        label: "Price Low → High",
    },
    {
        key: "high",
        label: "Price High → Low",
    },
    {
        key: "az",
        label: "A → Z",
    },
];

export default function MedicineGrid({
    medicines = [],
    isLoading = false,
    filters,
    setFilters
}) {

    const filteredMedicines = medicines;

    return (

        <section>
            {/* Top */}
            <div className="mb-10 flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
                <div>
                    <h2 className="text-3xl font-black text-slate-900">
                        All Medicines
                    </h2>
                    {!isLoading && (
                        <p className="mt-2 text-slate-500">
                            Showing {filteredMedicines.length} medicines
                        </p>
                    )}
                </div>
                <div className="w-full md:w-72">
                    <div className="relative">
                        <select
                            value={filters?.sort || "default"}
                            onChange={(e) => {
                                setFilters({
                                    ...filters,
                                    sort: e.target.value
                                });
                            }}
                            className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 outline-none transition focus:border-[#16B7A8] focus:ring-2 focus:ring-[#16B7A8]/20 appearance-none cursor-pointer font-medium"
                        >
                            {sortOptions.map((item) => (
                                <option key={item.key} value={item.key}>
                                    {item.label}
                                </option>
                            ))}
                        </select>
                        <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-slate-500 w-0 h-0"></div>
                    </div>
                </div>
            </div>

            {/* Medicines Grid */}
            {isLoading ? (
                <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                        <MedicineCardSkeleton key={item} />
                    ))}
                </div>
            ) : filteredMedicines.length > 0 ? (
                <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredMedicines.map((medicine) => (
                        <MedicineCard
                            key={medicine._id}
                            medicine={medicine}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center rounded-[32px] border-2 border-dashed border-slate-300 bg-slate-50 py-24">
                    <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-cyan-100">
                        <span className="text-5xl">
                            💊
                        </span>
                    </div>
                    <h3 className="text-3xl font-black text-slate-800">
                        No Medicines Found
                    </h3>
                    <p className="mt-4 max-w-lg text-center leading-8 text-slate-500">
                        We couldn&apos;t find any medicines matching your
                        current filters. Try changing your search,
                        category, or sorting options.
                    </p>
                </div>
            )}
        </section>

    );
}

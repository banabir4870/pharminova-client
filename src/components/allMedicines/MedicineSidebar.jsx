"use client";

import {
    Accordion,
    AccordionItem,
    Checkbox,
    Slider,
    Button,
    Input,
} from "@heroui/react";

import {
    FaSearch,
    FaFilter,
    FaUndoAlt,
} from "react-icons/fa";


// ==========================================

const categories = [
    "Pain Relief",
    "Antibiotics",
    "Vitamins",
    "Diabetes",
    "Heart Care",
    "Baby Care",
    "Skin Care",
    "Women's Health",
    "Men's Health",
    "Digestive Health",
    "Cold & Flu",
    "Eye Care",
];

const ratings = [
    { label: "5 Stars", value: 5 },
    { label: "4 Stars & Up", value: 4 },
    { label: "3 Stars & Up", value: 3 },
];

// ==========================================


export default function MedicineSidebar({ filters, setFilters }) {

    // Category handler
    const handleCategoryChange = (category, checked) => {
        const updatedCategories = checked
            ? [...filters.categories, category]
            : filters.categories.filter((item) => item !== category);

        setFilters({ ...filters, categories: updatedCategories });
    };

    // Rating handler (acts as radio — click again to deselect)
    const handleRatingChange = (value) => {
        setFilters({
            ...filters,
            rating: filters.rating === value ? 0 : value,
        });
    };

    // Prescription handler
    const handlePrescriptionChange = (value) => {
        setFilters({
            ...filters,
            prescription: filters.prescription === value ? "" : value,
        });
    };

    // Availability handler
    const handleAvailabilityChange = (value) => {
        setFilters({
            ...filters,
            availability: filters.availability === value ? "" : value,
        });
    };

    // Reset Filter
    const resetFilters = () => {
        setFilters({
            search: "",
            categories: [],
            rating: 0,
            maxPrice: 5000,
            prescription: "",
            availability: "",
            sort: "default",
        });
    };


    return (

        <aside className="sticky top-24 rounded-[32px] border border-default-200 bg-content1 p-6 shadow-lg">


            {/* Title */}

            <div className="mb-8 flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16B7A8] text-white">
                    <FaFilter />
                </div>

                <div>
                    <h2 className="text-2xl font-black text-slate-900">Filters</h2>
                    <p className="text-sm text-slate-500">Find medicines quickly</p>
                </div>

            </div>



            {/* Search */}

            <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                    <FaSearch size={13} />
                </span>
                <input
                    type="text"
                    placeholder="Search medicine..."
                    value={filters.search}
                    onChange={(e) =>
                        setFilters({
                            ...filters,
                            search: e.target.value,
                        })
                    }
                    className="h-11 w-full rounded-xl border border-default-200 bg-background pl-9 pr-4 text-sm text-foreground placeholder:text-default-400 outline-none transition-all duration-300 focus:border-[#16B7A8] focus:ring-2 focus:ring-[#16B7A8]/20"
                />
            </div>



            <div className="my-8 h-px bg-slate-200" />



            {/* Reset */}

            <button
                onClick={resetFilters}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#16B7A8] font-semibold text-white transition-all duration-300 hover:bg-[#11998d]"
            >
                <FaUndoAlt size={13} />
                Reset Filters
            </button>



            <div className="mt-6 rounded-2xl bg-cyan-50 p-5">

                <h4 className="font-bold text-[#0F4C81]">💡 Quick Tip</h4>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                    Use multiple filters together to quickly find
                    the medicine you&apos;re looking for.
                </p>

            </div>



        </aside>

    );


}
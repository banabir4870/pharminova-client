"use client";

import { Button } from "@heroui/react";

import {
    FaChevronLeft,
    FaChevronRight,
} from "react-icons/fa";

export default function Pagination({

    currentPage,

    setCurrentPage,

    totalPages = 1

}) {

    const pages = Array.from(
        { length: totalPages },
        (_, i) => i + 1
    );

    const previousPage = () => {

        if (currentPage > 1) {

            setCurrentPage(
                currentPage - 1
            )

        }

    }

    const nextPage = () => {

        if (currentPage < totalPages) {

            setCurrentPage(
                currentPage + 1
            )

        }

    }

    return (
        <section className="mt-20">

            <div className="flex flex-col items-center justify-between gap-6 rounded-[30px] border border-slate-200 bg-white p-6 shadow-lg md:flex-row">

                {/* Left */}

                <div>

                    <h3 className="text-xl font-bold text-slate-900">

                        Browse More Medicines

                    </h3>

                    <p className="mt-2 text-slate-500">

                        Page {currentPage} of {totalPages}

                    </p>

                </div>

                {/* Right */}

                <div className="flex flex-wrap items-center justify-center gap-3">

                    {/* Previous */}

                    <Button
                        isIconOnly
                        variant="bordered"
                        onPress={previousPage}
                        isDisabled={currentPage === 1}
                        className="border-slate-300 text-black"
                    >
                        <FaChevronLeft />
                    </Button>

                    {/* Page Numbers */}

                    {pages.map((page) => (

                        <Button
                            key={page}
                            onPress={() => setCurrentPage(page)}
                            className={
                                currentPage === page
                                    ? "bg-[#16B7A8] text-white"
                                    : "border border-slate-300 bg-white text-slate-700 hover:border-[#16B7A8] hover:text-[#16B7A8]"
                            }
                        >
                            {page}
                        </Button>

                    ))}

                    {/* Next */}

                    <Button
                        isIconOnly
                        variant="bordered"
                        onPress={nextPage}
                        isDisabled={currentPage === totalPages}
                        className="border-slate-300 text-black"
                    >
                        <FaChevronRight />
                    </Button>

                </div>

            </div>

        </section>
    );
}
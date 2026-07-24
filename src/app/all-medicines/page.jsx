"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

import ExploreBanner from "@/components/allMedicines/ExploreBanner";
import MedicineGrid from "@/components/allMedicines/MedicineGrid";
import MedicineSidebar from "@/components/allMedicines/MedicineSidebar";
import Pagination from "@/components/allMedicines/Pagination";


export default function ExploreMedicinesPage() {


    const [filters, setFilters] = useState({

        search: "",

        categories: [],

        rating: 0,

        maxPrice: 5000,

        prescription: "",

        availability: "",

        sort: "default"

    });


    const [currentPage, setCurrentPage] = useState(1);

    const { data, isLoading } = useQuery({
        queryKey: ["medicines", filters, currentPage],
        queryFn: async () => {
            const queryParams = {
                page: currentPage,
                limit: 9,
                status: "approved"
            };
            if (filters.search) queryParams.search = filters.search;
            if (filters.categories && filters.categories.length) {
                queryParams.categories = filters.categories.join(",");
            }
            if (filters.rating) queryParams.rating = filters.rating;
            if (filters.maxPrice) queryParams.maxPrice = filters.maxPrice;
            if (filters.prescription) queryParams.prescription = filters.prescription;
            if (filters.availability) queryParams.availability = filters.availability;
            if (filters.sort) queryParams.sort = filters.sort;

            const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/medicines`, { params: queryParams });
            return response.data;
        }
    });

    const handleSetFilters = (newFilters) => {
        setFilters(newFilters);
        setCurrentPage(1);
    };

    const medicines = data?.medicines || [];
    const totalPages = data?.totalPages || 1;



    return (

        <main className="min-h-screen bg-slate-50">


            <ExploreBanner filters={filters} setFilters={handleSetFilters} />



            <section className="mx-auto max-w-[1500px] px-6 py-20">


                <div className="grid gap-10 lg:grid-cols-12">



                    {/* Sidebar */}

                    <div className="lg:col-span-3">

                        <MedicineSidebar

                            filters={filters}

                            setFilters={handleSetFilters}

                        />

                    </div>




                    {/* Medicines */}

                    <div className="lg:col-span-9">


                        <MedicineGrid
                            medicines={medicines}
                            isLoading={isLoading}
                            filters={filters}
                            setFilters={handleSetFilters}
                        />

                        <Pagination
                            currentPage={currentPage}
                            setCurrentPage={setCurrentPage}
                            totalPages={totalPages}
                        />


                    </div>



                </div>


            </section>


        </main>

    );

}
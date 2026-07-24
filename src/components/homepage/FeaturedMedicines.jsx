"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

import { Button } from "@heroui/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import {
    FaArrowRight,
    FaStar,
    FaCapsules,
} from "react-icons/fa";

import MedicineCardSkeleton from "@/components/skeletons/MedicineCardSkeleton";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function FeaturedMedicines() {
    const { data, isLoading } = useQuery({
        queryKey: ["featured-medicines"],
        queryFn: async () => {
            const { data } = await axios.get(`${API}/medicines`, {
                params: { status: "approved", limit: 8 }
            });
            return data;
        },
        staleTime: 5 * 60 * 1000,
    });

    const medicines = data?.medicines || [];

    return (
        <section className="bg-white py-24">
            <div className="mx-auto max-w-[1500px] px-6">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: .6 }}
                    viewport={{ once: true }}
                    className="mb-14 text-center"
                >
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-cyan-100 px-5 py-2">
                        <FaCapsules className="text-[#16B7A8]" />
                        <span className="font-semibold text-[#16B7A8]">
                            Featured Collection
                        </span>
                    </div>

                    <h2 className="text-4xl font-black text-slate-900 md:text-5xl">
                        Featured Medicines
                    </h2>

                    <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
                        Discover our most trusted and frequently purchased
                        medicines from licensed pharmacies across Bangladesh.
                    </p>
                </motion.div>

                {/* Swiper */}
                {isLoading ? (
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={30}
                        slidesPerView={1}
                        className="!pb-2"
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                            1400: { slidesPerView: 4 },
                        }}
                    >
                        {[1, 2, 3, 4].map((item) => (
                            <SwiperSlide key={item} className="!h-auto">
                                <MedicineCardSkeleton />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                ) : medicines.length > 0 ? (
                    <Swiper
                        modules={[Navigation]}
                        navigation
                        spaceBetween={30}
                        slidesPerView={1}
                        className="!pb-2"
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                            1400: { slidesPerView: 4 },
                        }}
                    >
                        {medicines.map((medicine) => (
                            <SwiperSlide key={medicine._id} className="!h-auto">
                                <motion.div
                                    whileHover={{ y: -8 }}
                                    transition={{ duration: 0.3 }}
                                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-2xl"
                                >
                                    {/* Image */}
                                    <div className="relative h-60 overflow-hidden bg-slate-50 border-b border-slate-100">
                                        <Image
                                            src={medicine.image || "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80"}
                                            alt={medicine.name}
                                            fill
                                            className="object-cover transition duration-500 group-hover:scale-110"
                                        />

                                        <span className="absolute left-4 top-4 rounded-full bg-[#16B7A8] px-4 py-1 text-xs font-semibold text-white">
                                            {medicine.category}
                                        </span>

                                        <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1 shadow">
                                            <FaStar className="text-yellow-500" />
                                            <span className="text-sm font-semibold">
                                                {medicine.rating || 4.5}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex flex-1 flex-col p-6">
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-900 truncate">
                                                {medicine.name}
                                            </h3>
                                            <p className="text-sm text-[#16B7A8] truncate mt-1">
                                                {medicine.brand || medicine.company || "PharmInova"}
                                            </p>
                                        </div>

                                        <p className="mt-4 line-clamp-2 text-sm leading-7 text-slate-600">
                                            {medicine.description}
                                        </p>

                                        {/* Bottom Section */}
                                        <div className="mt-auto pt-6">
                                            <div className="mb-5 flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm text-slate-500">Price</p>
                                                    <h3 className="text-2xl font-black text-[#0F4C81]">
                                                        ৳ {medicine.price}
                                                    </h3>
                                                </div>

                                                <span
                                                    className={`rounded-full px-4 py-1 text-xs font-semibold ${medicine.stock > 0
                                                        ? "bg-emerald-100 text-emerald-700"
                                                        : "bg-rose-100 text-rose-700"
                                                        }`}
                                                >
                                                    {medicine.stock > 0 ? "In Stock" : "Out of Stock"}
                                                </span>
                                            </div>

                                            <Link href={`/medicine/${medicine._id}`}>
                                                <Button
                                                    endcontent={<FaArrowRight />}
                                                    className="w-full bg-[#16B7A8] font-semibold text-white transition duration-300 hover:bg-[#119b8f]"
                                                >
                                                    View Details
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                </motion.div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                ) : (
                    <div className="text-center text-slate-500 py-10">
                        No featured medicines available at the moment.
                    </div>
                )}

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: .6 }}
                    viewport={{ once: true }}
                    className="mt-16 flex justify-center"
                >
                    <Link href="/all-medicines">
                        <Button                                                      
                            size="lg"
                            endcontent={<FaArrowRight />}
                            className="rounded-full bg-[#0F4C81] px-8 font-semibold text-white hover:bg-[#0b3a63]"
                        >
                            View All Medicines
                        </Button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
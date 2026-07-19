"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { Button } from "@heroui/react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import {
    FaArrowRight,
    FaStar,
    FaCapsules,
} from "react-icons/fa";

// ====================================================

const featuredMedicines = [
    {
        id: 1,
        name: "Paracetamol 500mg",
        company: "Square Pharmaceuticals",
        category: "Pain Relief",
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80",
        description: "Fast and effective relief from fever and mild pain.",
        price: 120,
        rating: 4.9,
        stock: "In Stock",
    },
    {
        id: 2,
        name: "Napa Extra",
        company: "Beximco Pharma",
        category: "Pain Relief",
        image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&q=80",
        description: "Trusted medicine for headache and body pain.",
        price: 90,
        rating: 4.8,
        stock: "In Stock",
    },
    {
        id: 3,
        name: "Vitamin C",
        company: "ACI Pharma",
        category: "Vitamin",
        image: "https://images.unsplash.com/photo-1576602976047-174e57a47881?w=600&q=80",
        description: "Supports immunity and improves daily nutrition.",
        price: 220,
        rating: 4.7,
        stock: "Limited",
    },
    {
        id: 4,
        name: "Omeprazole",
        company: "Incepta Pharma",
        category: "Gastric",
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&q=80",
        description: "Provides relief from acidity and ulcers.",
        price: 180,
        rating: 4.8,
        stock: "In Stock",
    },
    {
        id: 5,
        name: "Ace",
        company: "Square Pharmaceuticals",
        category: "Pain Relief",
        image: "https://images.unsplash.com/photo-1626716493137-b67fe9501e76?w=600&q=80",
        description: "Popular medicine for fever and pain management.",
        price: 110,
        rating: 4.9,
        stock: "In Stock",
    },
    {
        id: 6,
        name: "Monas",
        company: "Renata",
        category: "Allergy",
        image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&q=80",
        description: "Helps control allergy symptoms quickly.",
        price: 340,
        rating: 4.7,
        stock: "In Stock",
    },
];

// ====================================================

export default function FeaturedMedicines() {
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

                <Swiper
                    modules={[Navigation]}
                    navigation
                    spaceBetween={30}
                    slidesPerView={1}
                    className="!pb-2"
                    breakpoints={{
                        640: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                        1400: {
                            slidesPerView: 4,
                        },
                    }}
                >

                    {featuredMedicines.map((medicine) => (

                        <SwiperSlide
                            key={medicine.id}
                            className="!h-auto"
                        >
                            <motion.div
                                whileHover={{ y: -8 }}
                                transition={{ duration: 0.3 }}
                                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-2xl"
                            >
                                {/* Image */}
                                <div className="relative h-60 overflow-hidden">
                                    <Image
                                        src={medicine.image}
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
                                            {medicine.rating}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex flex-1 flex-col p-6">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900">
                                            {medicine.name}
                                        </h3>

                                        <p className="text-sm text-[#16B7A8]">
                                            {medicine.company}
                                        </p>
                                    </div>

                                    <p className="mt-4 line-clamp-2 text-sm leading-7 text-slate-600">
                                        {medicine.description}
                                    </p>

                                    {/* Bottom Section */}
                                    <div className="mt-auto pt-6">
                                        <div className="mb-5 flex items-center justify-between">
                                            <div>
                                                <p className="text-sm text-slate-500">
                                                    Price
                                                </p>

                                                <h3 className="text-2xl font-black text-[#0F4C81]">
                                                    ৳ {medicine.price}
                                                </h3>
                                            </div>

                                            <span
                                                className={`rounded-full px-4 py-1 text-xs font-semibold ${medicine.stock === "In Stock"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-yellow-100 text-yellow-700"
                                                    }`}
                                            >
                                                {medicine.stock}
                                            </span>
                                        </div>

                                        <Button
                                            as={Link}
                                            href={`/medicines/${medicine.id}`}
                                            endContent={<FaArrowRight />}
                                            className="w-full bg-[#16B7A8] font-semibold text-white transition duration-300 hover:bg-[#119b8f]"
                                        >
                                            View Details
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        </SwiperSlide>

                    ))}

                </Swiper>

                {/* Bottom CTA */}

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: .6 }}
                    viewport={{ once: true }}
                    className="mt-16 flex justify-center"
                >

                    <Button
                        as={Link}
                        href="/all-medicines"
                        size="lg"
                        endContent={<FaArrowRight />}
                        className="rounded-full bg-[#0F4C81] px-8 font-semibold text-white hover:bg-[#0b3a63]"
                    >
                        View All Medicines
                    </Button>

                </motion.div>

            </div>

        </section>
    );
}
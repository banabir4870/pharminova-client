"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { Button } from "@heroui/react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import {
    FaArrowRight,
    FaStar,
    FaCheckCircle,
    FaUserMd,
    FaBriefcaseMedical,
} from "react-icons/fa";

// =======================================================

const pharmacists = [
    {
        id: 1,
        name: "Dr. Sarah Ahmed",
        degree: "PharmD",
        specialization: "Clinical Pharmacist",
        experience: "8 Years",
        medicines: 185,
        rating: 4.9,
        image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
        id: 2,
        name: "Dr. Imran Hossain",
        degree: "B.Pharm",
        specialization: "Hospital Pharmacist",
        experience: "6 Years",
        medicines: 162,
        rating: 4.8,
        image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
        id: 3,
        name: "Dr. Nusrat Jahan",
        degree: "PharmD",
        specialization: "Community Pharmacist",
        experience: "9 Years",
        medicines: 210,
        rating: 5.0,
        image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
        id: 4,
        name: "Dr. Tanvir Hasan",
        degree: "M.Pharm",
        specialization: "Retail Pharmacist",
        experience: "7 Years",
        medicines: 176,
        rating: 4.9,
        image: "https://randomuser.me/api/portraits/men/75.jpg",
    },
];

// =======================================================

export default function TrustedPharmacists() {
    return (
        <section className="bg-white py-24">

            <div className="mx-auto max-w-[1500px] px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: .6 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >

                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-cyan-100 px-5 py-2">

                        <FaUserMd className="text-[#16B7A8]" />

                        <span className="font-semibold text-[#16B7A8]">

                            Verified Healthcare Professionals

                        </span>

                    </div>

                    <h2 className="text-4xl font-black text-slate-900 md:text-5xl">

                        Trusted Pharmacists

                    </h2>

                    <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">

                        Meet our experienced and licensed pharmacists who are
                        committed to providing safe medicines and professional
                        healthcare guidance.

                    </p>

                </motion.div>

                {/* Swiper */}

                <Swiper
                    modules={[Navigation]}
                    navigation
                    spaceBetween={30}
                    slidesPerView={1}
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

                    {pharmacists.map((pharmacist) => (

                        <SwiperSlide key={pharmacist.id}>

                            <motion.div
                                whileHover={{ y: -10 }}
                                transition={{ duration: .3 }}
                                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-[#16B7A8] hover:shadow-2xl"
                            >

                                {/* Image */}

                                <div className="relative h-80 overflow-hidden">

                                    <Image
                                        src={pharmacist.image}
                                        alt={pharmacist.name}
                                        fill
                                        className="object-cover transition duration-500 group-hover:scale-110"
                                    />

                                    {/* Verified Badge */}

                                    <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-[#16B7A8] px-4 py-2 text-xs font-semibold text-white shadow-lg">

                                        <FaCheckCircle />

                                        Verified

                                    </div>

                                </div>

                                {/* Content */}

                                <div className="space-y-5 p-6">

                                    <div>

                                        <h3 className="text-2xl font-bold text-slate-900">

                                            {pharmacist.name}

                                        </h3>

                                        <p className="mt-1 font-medium text-[#16B7A8]">

                                            {pharmacist.degree}

                                        </p>

                                    </div>

                                    <div className="flex items-center gap-2 text-slate-600">

                                        <FaBriefcaseMedical className="text-[#16B7A8]" />

                                        <span>

                                            {pharmacist.specialization}

                                        </span>

                                    </div>

                                    <div className="grid grid-cols-2 gap-4">

                                        <div className="rounded-2xl bg-slate-50 p-4 text-center">

                                            <h4 className="text-xl font-bold text-[#0F4C81]">

                                                {pharmacist.experience}

                                            </h4>

                                            <p className="mt-1 text-sm text-slate-500">

                                                Experience

                                            </p>

                                        </div>

                                        <div className="rounded-2xl bg-slate-50 p-4 text-center">

                                            <div className="flex justify-center gap-1">

                                                <FaStar className="text-yellow-500" />

                                                <span className="font-bold">

                                                    {pharmacist.rating}

                                                </span>

                                            </div>

                                            <p className="mt-1 text-sm text-slate-500">

                                                Rating

                                            </p>

                                        </div>

                                    </div>

                                    {/* Bottom Info */}

                                    <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">

                                        <div>

                                            <h4 className="text-2xl font-black text-[#0F4C81]">
                                                {pharmacist.medicines}
                                            </h4>

                                            <p className="text-sm text-slate-500">
                                                Medicines Listed
                                            </p>

                                        </div>

                                        <span className="rounded-full bg-green-100 px-4 py-2 text-xs font-semibold text-green-700">
                                            Active
                                        </span>

                                    </div>

                                    {/* View Profile Button */}

                                    <Button
                                        as={Link}
                                        href={`/pharmacists/${pharmacist.id}`}
                                        endcontent={<FaArrowRight />}
                                        className="w-full bg-[#16B7A8] font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-[#119b8f]"
                                    >
                                        View Profile
                                    </Button>
                                </div>
                            </motion.div>


                        </SwiperSlide>

                    ))}

                </Swiper>

                {/* ====================================================== */}
                {/* Bottom CTA */}
                {/* ====================================================== */}

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: .6 }}
                    viewport={{ once: true }}
                    className="mt-16 flex justify-center"
                >

                </motion.div>

            </div>

        </section>
    );
}
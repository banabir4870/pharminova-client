"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { Input, Button } from "@heroui/react";

import {
    FaSearch,
    FaCapsules,
    FaArrowRight,
} from "react-icons/fa";

export default function ExploreBanner({ filters, setFilters }) {
    const handleSearchClick = () => {
        // Simple indicator or scroll
    };

    return (
        <section className="relative overflow-hidden bg-gradient-to-r from-[#0F4C81] via-[#1565A5] to-[#16B7A8] py-24">

            {/* Background Blur */}

            <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" />

            <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

            <div className="relative mx-auto max-w-[1500px] px-6">

                <div className="grid items-center gap-16 lg:grid-cols-2">

                    {/* ======================================== */}
                    {/* Left Side */}
                    {/* ======================================== */}

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: .7 }}
                        viewport={{ once: true }}
                    >

                        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur-lg">

                            <FaCapsules className="text-white" />

                            <span className="font-semibold text-white">

                                Explore Medicines

                            </span>

                        </div>

                        <h1 className="mt-8 text-5xl font-black leading-tight text-white lg:text-6xl">

                            Find Genuine

                            <span className="block text-cyan-200">

                                Medicines Online

                            </span>

                        </h1>

                        <p className="mt-7 max-w-2xl text-lg leading-8 text-cyan-100">

                            Browse thousands of authentic medicines from
                            verified pharmacists across Bangladesh.
                            Compare prices, check ratings and order
                            confidently from PharmInova.

                        </p>

                        {/* Breadcrumb */}

                        <div className="mt-8 flex items-center gap-3 text-cyan-100">

                            <Link
                                href="/"
                                className="transition hover:text-white"
                            >
                                Home
                            </Link>

                            <span>/</span>

                            <span className="font-semibold text-white">

                                Explore Medicines

                            </span>

                        </div>

                    </motion.div>

                    {/* ======================================== */}
                    {/* Right Side */}
                    {/* ======================================== */}

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: .7 }}
                        viewport={{ once: true }}
                    >

                        <div className="rounded-[36px] border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">

                            <h3 className="text-3xl font-black text-white">

                                Search Your Medicine

                            </h3>

                            <p className="mt-4 leading-8 text-cyan-100">

                                Search medicines by name, category or manufacturer.

                            </p>

                            <div className="mt-8 space-y-5">

                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                                        <FaSearch size={15} />
                                    </span>
                                    <input
                                        type="text"
                                        placeholder="Search medicine..."
                                        value={filters?.search || ""}
                                        onChange={(e) => setFilters?.({ ...filters, search: e.target.value })}
                                        className="w-full h-14 rounded-2xl border border-white/20 bg-white/10 pl-11 pr-4 text-white placeholder-cyan-100 outline-none transition focus:border-white focus:bg-white/20"
                                    />
                                </div>

                                <Button
                                    size="lg"
                                    onClick={handleSearchClick}
                                    endContent={<FaArrowRight />}
                                    className="h-16 w-full rounded-2xl bg-[#16B7A8] text-lg font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#129b8f]"
                                >
                                    Search Medicines
                                </Button>

                            </div>
                            {/* Quick Stats */}

                            <div className="mt-10 grid grid-cols-3 gap-4">

                                <div className="rounded-2xl bg-white/10 p-5 text-center backdrop-blur-lg">

                                    <h4 className="text-3xl font-black text-white">

                                        12K+

                                    </h4>

                                    <p className="mt-2 text-sm text-cyan-100">

                                        Medicines

                                    </p>

                                </div>

                                <div className="rounded-2xl bg-white/10 p-5 text-center backdrop-blur-lg">

                                    <h4 className="text-3xl font-black text-white">

                                        850+

                                    </h4>

                                    <p className="mt-2 text-sm text-cyan-100">

                                        Pharmacists

                                    </p>

                                </div>

                                <div className="rounded-2xl bg-white/10 p-5 text-center backdrop-blur-lg">

                                    <h4 className="text-3xl font-black text-white">

                                        25K+

                                    </h4>

                                    <p className="mt-2 text-sm text-cyan-100">

                                        Customers

                                    </p>

                                </div>

                            </div>

                            {/* Trust Badge */}

                            <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-lg">

                                <div className="flex items-center justify-between">

                                    <div>

                                        <h4 className="font-bold text-white">

                                            100% Genuine Medicines

                                        </h4>

                                        <p className="mt-2 text-sm leading-6 text-cyan-100">

                                            Verified pharmacists • Trusted brands •
                                            Fast delivery across Bangladesh

                                        </p>

                                    </div>

                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#16B7A8] text-3xl">

                                        💊

                                    </div>

                                </div>

                            </div>

                        </div>

                    </motion.div>

                </div>

            </div>

        </section>
    );
}
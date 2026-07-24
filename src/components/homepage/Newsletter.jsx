"use client";

import { motion } from "framer-motion";

import { Input, Button } from "@heroui/react";

import {
    FaEnvelope,
    FaPaperPlane,
    FaCheckCircle,
    FaHeartbeat,
    FaRobot,
    FaTags,
} from "react-icons/fa";

export default function Newsletter() {
    return (
        <section className="relative overflow-hidden py-24">

            {/* Background */}

            <div className="absolute inset-0 bg-gradient-to-r from-[#0F4C81] via-[#1565A5] to-[#16B7A8]" />

            {/* Blur Effects */}

            <div className="absolute -left-28 top-10 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" />

            <div className="absolute -right-28 bottom-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-6">

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: .6 }}
                    viewport={{ once: true }}
                    className="grid items-center gap-14 lg:grid-cols-2"
                >

                    {/* ================================= */}
                    {/* LEFT SIDE */}
                    {/* ================================= */}

                    <div>

                        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur-lg">

                            <FaEnvelope className="text-white" />

                            <span className="font-semibold text-white">

                                Newsletter

                            </span>

                        </div>

                        <h2 className="mt-7 text-4xl font-black leading-tight text-white md:text-5xl">

                            Stay Healthy with
                            <span className="block text-cyan-200">

                                PharmInova

                            </span>

                        </h2>

                        <p className="mt-6 max-w-xl text-lg leading-8 text-cyan-100">

                            Subscribe to receive medicine updates,
                            healthcare articles, AI-powered wellness
                            insights, exclusive discounts and special
                            pharmacy offers directly in your inbox.

                        </p>

                        {/* Benefits */}

                        <div className="mt-10 flex flex-wrap gap-4">

                            <div className="flex items-center gap-3 rounded-full bg-white/10 px-5 py-3 backdrop-blur-lg">

                                <FaHeartbeat className="text-cyan-200" />

                                <span className="font-medium text-white">

                                    Weekly Health Tips

                                </span>

                            </div>

                            <div className="flex items-center gap-3 rounded-full bg-white/10 px-5 py-3 backdrop-blur-lg">

                                <FaRobot className="text-cyan-200" />

                                <span className="font-medium text-white">

                                    AI Insights

                                </span>

                            </div>

                            <div className="flex items-center gap-3 rounded-full bg-white/10 px-5 py-3 backdrop-blur-lg">

                                <FaTags className="text-cyan-200" />

                                <span className="font-medium text-white">

                                    Exclusive Offers

                                </span>

                            </div>

                        </div>

                    </div>

                    {/* ================================= */}
                    {/* RIGHT SIDE */}
                    {/* ================================= */}

                    <motion.div
                        whileHover={{
                            y: -6,
                        }}
                        transition={{
                            duration: .3,
                        }}
                        className="rounded-[36px] border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl lg:p-10"
                    >

                        <h3 className="text-3xl font-black text-white">

                            Subscribe Now

                        </h3>

                        <p className="mt-4 leading-7 text-cyan-100">

                            Join more than 10,000 healthcare-conscious
                            people and never miss important updates.

                        </p>

                        {/* Form */}

                        <div className="mt-8 space-y-5">
                            <Input
                                type="email"
                                size="lg"
                                placeholder="Enter your email address"
                                startcontent={<FaEnvelope className="text-slate-400" />}
                                className="w-full"
                                classnames={{
                                    base: "w-full",
                                    mainWrapper: "w-full",
                                    inputWrapper: "w-full h-16 rounded-2xl bg-white shadow-xl",
                                }}
                            />

                            <Button
                                size="lg"
                                endcontent={<FaPaperPlane />}
                                className="h-16 w-full rounded-2xl bg-[#16B7A8] text-lg font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#129b8f]"
                            >
                                Subscribe Now
                            </Button>
                        </div>
                        {/* Subscribers */}

                        <div className="mt-10 rounded-3xl bg-white/10 p-6 backdrop-blur-lg">

                            <div className="flex items-center justify-between">

                                <div>

                                    <h2 className="text-5xl font-black text-white">

                                        10K+

                                    </h2>

                                    <p className="mt-2 text-cyan-100">

                                        Happy Subscribers

                                    </p>

                                </div>

                                <div className="text-right">

                                    <h3 className="text-2xl font-black text-yellow-300">

                                        ★★★★★

                                    </h3>

                                    <p className="mt-2 text-cyan-100">

                                        Trusted by thousands

                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* Trust Badges */}

                        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

                            <div className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-4">

                                <FaCheckCircle className="text-green-300" />

                                <span className="font-medium text-white">

                                    Secure

                                </span>

                            </div>

                            <div className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-4">

                                <FaCheckCircle className="text-green-300" />

                                <span className="font-medium text-white">

                                    No Spam

                                </span>

                            </div>

                            <div className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-4">

                                <FaCheckCircle className="text-green-300" />

                                <span className="font-medium text-white">

                                    Cancel Anytime

                                </span>

                            </div>

                        </div>

                    </motion.div>

                </motion.div>

            </div>

        </section>
    );
}
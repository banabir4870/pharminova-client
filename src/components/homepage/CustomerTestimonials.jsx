"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import {
    FaStar,
    FaQuoteLeft,
    FaCheckCircle,
} from "react-icons/fa";

// ========================================================

const testimonials = [
    {
        id: 1,
        name: "Tanvir Hasan",
        location: "Dhaka",
        medicine: "Napa Extra",
        rating: 5,
        image:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80&auto=format&fit=crop",
        review:
            "Ordering medicines has never been easier. Fast delivery, genuine products and an excellent overall experience.",
    },
    {
        id: 2,
        name: "Nusrat Jahan",
        location: "Chattogram",
        medicine: "Vitamin C",
        rating: 5,
        image:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80&auto=format&fit=crop",
        review:
            "I love the clean interface and the verified pharmacists. The AI assistant helped me understand my medicines clearly.",
    },
    {
        id: 3,
        name: "Imran Hossain",
        location: "Khulna",
        medicine: "Paracetamol",
        rating: 5,
        image:
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80&auto=format&fit=crop",
        review:
            "Received my medicines within a day. Everything was authentic and securely packed.",
    },
    {
        id: 4,
        name: "Sarah Ahmed",
        location: "Sylhet",
        medicine: "Omeprazole",
        rating: 5,
        image:
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80&auto=format&fit=crop",
        review:
            "Highly recommended pharmacy platform. Customer support and medicine quality are outstanding.",
    },
];

// ========================================================

export default function CustomerTestimonials() {
    return (
        <section id="reviews" className="bg-gradient-to-b from-slate-50 to-cyan-50 py-24">

            <div className="mx-auto max-w-[1500px] px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: .6 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >

                    <span className="inline-flex rounded-full bg-cyan-100 px-5 py-2 font-semibold text-[#16B7A8]">

                        Customer Testimonials

                    </span>

                    <h2 className="mt-6 text-4xl font-black text-slate-900 md:text-5xl">

                        What Our Customers Say

                    </h2>

                    <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">

                        Thousands of customers trust PharmInova for authentic
                        medicines, verified pharmacists and a smooth online
                        healthcare experience.

                    </p>

                </motion.div>

                {/* Swiper */}

                <Swiper
                    modules={[Navigation, Autoplay]}
                    navigation
                    autoplay={{
                        delay: 3500,
                        disableOnInteraction: false,
                    }}
                    loop
                    spaceBetween={30}
                    slidesPerView={1}
                    breakpoints={{
                        768: {
                            slidesPerView: 2,
                        },
                        1280: {
                            slidesPerView: 3,
                        },
                    }}
                >

                    {testimonials.map((testimonial) => (

                        <SwiperSlide key={testimonial.id}>

                            <motion.div
                                whileHover={{
                                    y: -10,
                                }}
                                transition={{
                                    duration: .3,
                                }}
                                className="group h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-[#16B7A8] hover:shadow-2xl"
                            >

                                {/* Quote */}

                                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-100 text-3xl text-[#16B7A8] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#16B7A8] group-hover:text-white">

                                    <FaQuoteLeft />

                                </div>

                                {/* Rating */}

                                <div className="mb-5 flex gap-1">

                                    {[...Array(testimonial.rating)].map((_, index) => (

                                        <FaStar
                                            key={index}
                                            className="text-lg text-yellow-500"
                                        />

                                    ))}

                                </div>

                                {/* Review */}

                                <p className="min-h-[140px] leading-8 text-slate-600">

                                    &quot;{testimonial.review}&quot;

                                </p>

                                {/* User */}

                                <div className="mt-8 flex items-center gap-4">

                                    <div className="relative h-16 w-16 overflow-hidden rounded-full">

                                        <Image
                                            src={testimonial.image}
                                            alt={testimonial.name}
                                            fill
                                            className="object-cover"
                                        />

                                    </div>

                                    <div>

                                        <div className="flex items-center gap-2">

                                            <h3 className="font-bold text-slate-900">

                                                {testimonial.name}

                                            </h3>

                                            <FaCheckCircle className="text-[#16B7A8]" />

                                        </div>

                                        <p className="text-sm text-slate-500">

                                            {testimonial.location}

                                        </p>

                                        <p className="mt-1 text-sm font-medium text-[#16B7A8]">

                                            Purchased: {testimonial.medicine}

                                        </p>

                                    </div>

                                </div>
                                {/* Verified Purchase */}

                                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-6">

                                    <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">

                                        <FaCheckCircle />

                                        Verified Purchase

                                    </span>

                                    <span className="text-sm font-medium text-slate-500">

                                        2 weeks ago

                                    </span>

                                </div>

                            </motion.div>

                        </SwiperSlide>

                    ))}

                </Swiper>

                {/* Bottom CTA */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: .6 }}
                    viewport={{ once: true }}
                    className="mt-20 overflow-hidden rounded-[32px] bg-gradient-to-r from-[#0F4C81] via-[#1565a5] to-[#16B7A8] p-10 text-center text-white"
                >

                    <h3 className="text-3xl font-black md:text-4xl">

                        Trusted by Thousands of Happy Customers

                    </h3>

                    <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-cyan-100">

                        Join thousands of satisfied customers who rely on
                        PharmInova for genuine medicines, verified pharmacists,
                        AI-powered healthcare assistance, and fast delivery
                        across Bangladesh.

                    </p>

                    <button className="mt-8 rounded-full bg-white px-8 py-4 font-bold text-[#16B7A8] transition-all duration-300 hover:scale-105 hover:shadow-2xl">

                        Read More Reviews

                    </button>

                </motion.div>

            </div>

        </section>
    );
}
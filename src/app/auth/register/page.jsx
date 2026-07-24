"use client";

import { useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { motion } from "framer-motion";

import {
    Form,
    Input,
    Button,
} from "@heroui/react";

import {
    FaUser,
    FaEnvelope,
    FaGoogle,
    FaCapsules,
    FaRobot,
} from "react-icons/fa";
import { FaTruckMedical } from "react-icons/fa6";
import { redirect } from "next/navigation";
import { authClient } from "@/lib/auth-client";



export default function RegisterPage() {
    const [role, setRole] = useState("user");

    const onSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const userData = Object.fromEntries(formData.entries());

        const {data, error} = await authClient.signUp.email({
            name: userData.fullName,
            email: userData.email,
            password: userData.password,
            image: userData.image,
            role: userData.role,
            callbackUrl: "/"
        });


        if (data) {
            alert('Account Created Successfully.')
            redirect('/')
        }
        if (error) {
            alert(`${error.message}`)
        }
    }

    const handleGoogleLogin = async () => {
        const data = await authClient.signIn.social({
            provider: "google",
        });

        if (data) {
            alert('LogIn Successfully.')
        }
    }


    return (

        <section className="relative overflow-hidden bg-slate-50">

            {/* Background */}

            <div className="absolute inset-0">

                <div className="absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-cyan-100 blur-3xl opacity-70" />

                <div className="absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-sky-100 blur-3xl opacity-70" />

            </div>

            <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-20">

                <div className="grid w-full items-center gap-20 lg:grid-cols-2">

                    {/* ========================================= */}
                    {/* LEFT */}
                    {/* ========================================= */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            x: -40,
                        }}
                        animate={{
                            opacity: 1,
                            x: 0,
                        }}
                        transition={{
                            duration: .5,
                        }}
                    >

                        <Link href="/">

                            <Image
                                src="/pharm_inova_logo.png"
                                alt="logo"
                                width={220}
                                height={70}
                                priority
                            />

                        </Link>

                        <p className="mt-8 inline-flex rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-[#0F4C81]">

                            Welcome to PharmInova

                        </p>

                        <h1 className="mt-6 text-5xl font-black leading-tight text-slate-900">

                            Your Trusted

                            <span className="block text-[#16B7A8]">

                                Digital Pharmacy

                            </span>

                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">

                            Buy genuine medicines, connect with verified
                            pharmacists and get AI powered healthcare
                            support from one trusted platform.

                        </p>

                        {/* Feature Cards */}

                        <div className="mt-12 space-y-5">

                            <div className="flex items-center gap-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">

                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#16B7A8] text-2xl text-white">

                                    <FaCapsules />

                                </div>

                                <div>

                                    <h3 className="font-bold text-slate-900">

                                        Genuine Medicines

                                    </h3>

                                    <p className="mt-1 text-slate-500">

                                        Only verified medicines from trusted pharmacies.

                                    </p>

                                </div>

                            </div>

                            <div className="flex items-center gap-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">

                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#16B7A8] text-2xl text-white">

                                    <FaRobot />

                                </div>

                                <div>

                                    <h3 className="font-bold text-slate-900">

                                        AI Health Assistant

                                    </h3>

                                    <p className="mt-1 text-slate-500">

                                        Instant medicine and healthcare guidance.

                                    </p>

                                </div>

                            </div>

                            <div className="flex items-center gap-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">

                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#16B7A8] text-2xl text-white">

                                    <FaTruckMedical />

                                </div>

                                <div>

                                    <h3 className="font-bold text-slate-900">

                                        Fast Delivery

                                    </h3>

                                    <p className="mt-1 text-slate-500">

                                        Medicines delivered safely to your doorstep.

                                    </p>

                                </div>

                            </div>

                        </div>

                    </motion.div>

                    {/* ========================================= */}
                    {/* RIGHT */}
                    {/* ========================================= */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 40,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{
                            duration: .5,
                        }}
                    >

                        <div className="rounded-[32px] border border-slate-200 bg-white p-10 shadow-[0_20px_70px_rgba(0,0,0,.08)]">

                            <div className="text-center">

                                <h2 className="text-4xl font-black text-slate-900">

                                    Create Account

                                </h2>

                                <p className="mt-3 text-slate-500">

                                    Create your PharmInova account in less than a minute.

                                </p>

                            </div>

                            <Form onSubmit={onSubmit} className="mt-10 w-full space-y-6">
                                {/* Full Name */}

                                <div className="w-full">

                                    <label
                                        htmlFor="fullName"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        Full Name
                                    </label>

                                    <Input
                                        id="fullName"
                                        name="fullName"
                                        placeholder="Enter your full name"
                                        size="lg"
                                        radius="lg"
                                        variant="bordered"
                                        startcontent={<FaUser className="text-slate-400" />}
                                        className="w-full"
                                        classnames={{
                                            inputWrapper:
                                                "h-14 border border-slate-300 shadow-none hover:border-[#16B7A8] group-data-[focus=true]:border-[#16B7A8]",
                                        }}
                                    />

                                </div>

                                {/* Email */}

                                <div className="w-full">

                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        Email Address
                                    </label>

                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="Enter your email address"
                                        size="lg"
                                        radius="lg"
                                        variant="bordered"
                                        startcontent={<FaEnvelope className="text-slate-400" />}
                                        className="w-full"
                                        classnames={{
                                            inputWrapper:
                                                "h-14 border border-slate-300 shadow-none hover:border-[#16B7A8] group-data-[focus=true]:border-[#16B7A8]",
                                        }}
                                    />

                                </div>
                                {/* Photo */}

                                <div className="w-full">

                                    <label
                                        htmlFor="fullName"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        Photo URL
                                    </label>

                                    <Input
                                        id="image"
                                        name="image"
                                        placeholder="Enter your photo URL"
                                        size="lg"
                                        radius="lg"
                                        variant="bordered"
                                        className="w-full"
                                        classnames={{
                                            inputWrapper:
                                                "h-14 border border-slate-300 shadow-none hover:border-[#16B7A8] group-data-[focus=true]:border-[#16B7A8]",
                                        }}
                                    />

                                </div>

                                {/* Password */}

                                <div className="w-full">

                                    <label
                                        htmlFor="password"
                                        className="mb-2 block text-sm font-semibold text-slate-700"
                                    >
                                        Password
                                    </label>

                                    <Input
                                        id="password"
                                        type="password"
                                        name="password"
                                        placeholder="Create a strong password"
                                        size="lg"
                                        radius="lg"
                                        variant="bordered"
                                        className="w-full"
                                        classnames={{
                                            inputWrapper:
                                                "h-14 border border-slate-300 shadow-none hover:border-[#16B7A8] group-data-[focus=true]:border-[#16B7A8]",
                                        }}
                                    />

                                </div>

                                {/* Register As */}

                                <div className="w-full">

                                    <label className="mb-3 block text-sm font-semibold text-slate-700">

                                        Register As

                                    </label>

                                    {/* Register As */}

                                    <div className="w-full">


                                        <div className="space-y-4">

                                            {/* Customer */}

                                            <button
                                                type="button"
                                                onClick={() => setRole("user")}
                                                className={`w-full rounded-2xl border-2 p-5 text-left transition-all duration-300 ${role === "user"
                                                    ? "border-[#16B7A8] bg-[#16B7A8]/10 shadow-md"
                                                    : "border-slate-300 bg-white hover:border-[#16B7A8]"
                                                    }`}
                                            >

                                                <div className="flex items-start justify-between">

                                                    <div className="flex items-center gap-4">

                                                        <div
                                                            className={`flex h-12 w-12 items-center justify-center rounded-xl ${role === "user"
                                                                ? "bg-[#16B7A8] text-white"
                                                                : "bg-slate-100 text-slate-600"
                                                                }`}
                                                        >
                                                            <FaUser className="text-lg" />
                                                        </div>

                                                        <div>

                                                            <h3 className="font-bold text-slate-900">
                                                                Customer / User
                                                            </h3>

                                                            <p className="mt-1 text-sm text-slate-500">
                                                                Buy medicines, manage orders and chat with AI.
                                                            </p>

                                                        </div>

                                                    </div>

                                                    <div
                                                        className={`mt-1 flex h-6 w-6 items-center justify-center rounded-full border-2 ${role === "user"
                                                            ? "border-[#16B7A8]"
                                                            : "border-slate-300"
                                                            }`}
                                                    >

                                                        {role === "user" && (
                                                            <div className="h-3 w-3 rounded-full bg-[#16B7A8]" />
                                                        )}

                                                    </div>

                                                </div>

                                            </button>

                                            {/* Pharmacist */}

                                            <button
                                                type="button"
                                                onClick={() => setRole("pharmacist")}
                                                className={`w-full rounded-2xl border-2 p-5 text-left transition-all duration-300 ${role === "pharmacist"
                                                    ? "border-[#16B7A8] bg-[#16B7A8]/10 shadow-md"
                                                    : "border-slate-300 bg-white hover:border-[#16B7A8]"
                                                    }`}
                                            >

                                                <div className="flex items-start justify-between">

                                                    <div className="flex items-center gap-4">

                                                        <div
                                                            className={`flex h-12 w-12 items-center justify-center rounded-xl ${role === "pharmacist"
                                                                ? "bg-[#16B7A8] text-white"
                                                                : "bg-slate-100 text-slate-600"
                                                                }`}
                                                        >
                                                            <FaCapsules className="text-lg" />
                                                        </div>

                                                        <div>

                                                            <h3 className="font-bold text-slate-900">
                                                                Pharmacist
                                                            </h3>

                                                            <p className="mt-1 text-sm text-slate-500">
                                                                Sell medicines, manage inventory and receive orders.
                                                            </p>

                                                        </div>

                                                    </div>

                                                    <div
                                                        className={`mt-1 flex h-6 w-6 items-center justify-center rounded-full border-2 ${role === "pharmacist"
                                                            ? "border-[#16B7A8]"
                                                            : "border-slate-300"
                                                            }`}
                                                    >

                                                        {role === "pharmacist" && (
                                                            <div className="h-3 w-3 rounded-full bg-[#16B7A8]" />
                                                        )}

                                                    </div>

                                                </div>

                                            </button>

                                        </div>

                                        {/* Hidden value for form submission */}

                                        <input
                                            type="hidden"
                                            name="role"
                                            value={role}
                                        />

                                    </div>

                                </div>
                                {/* Create Account Button */}

                                <Button
                                    type="submit"
                                    size="lg"
                                    className="mt-2 h-14 w-full rounded-2xl bg-[#16B7A8] text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#11998d] hover:shadow-xl"
                                >
                                    Create Account
                                </Button>

                                {/* OR */}

                                <div className="relative py-2">

                                    <div className="absolute left-0 top-1/2 w-full -translate-y-1/2 border-t border-slate-200" />

                                    <span className="relative mx-auto flex w-fit bg-white px-4 text-sm font-medium text-slate-500">

                                        OR

                                    </span>

                                </div>

                                {/* Google */}

                                <Button
                                    variant="bordered"
                                    onSubmit={handleGoogleLogin}
                                    size="lg"
                                    className="h-14 w-full rounded-2xl text-black border border-[#16B7A8] font-semibold transition-all duration-300  hover:bg-[#16B7A9]"
                                >
                                    <FaGoogle className="text-lg" /> Continue with Google
                                </Button>

                                {/* Login */}

                                <div className="pt-2 text-center">

                                    <p className="text-slate-600 gap-2 flex items-center justify-center">

                                        Already have an account?
                                        <span>
                                            <a
                                                href="/auth/login"
                                                className="mt-2 font-semibold text-[#16B7A8] transition hover:text-[#0F4C81]"
                                            >
                                                Login
                                            </a>
                                        </span>

                                    </p>



                                </div>

                            </Form>

                        </div>

                    </motion.div>

                </div>

            </div>

        </section>

    );
}
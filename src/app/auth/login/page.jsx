"use client";

import { useState } from "react";

import Link from "next/link";
import Image from "next/image";

import { motion } from "framer-motion";

import {
  Form,
  Input,
  Button,
  Checkbox,
} from "@heroui/react";

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaCapsules,
  FaRobot,
} from "react-icons/fa";

import { FaTruckMedical } from "react-icons/fa6";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";

export default function LoginPage() {

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const userData = Object.fromEntries(formData.entries());

    const { data, error } = await authClient.signIn.email({
      email: userData.email,
      password: userData.password,
      callbackUrl: "/"
    });


    if (data) {
      alert('Login successful.')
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

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .5 }}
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

              Welcome Back

            </p>

            <h1 className="mt-6 text-5xl font-black leading-tight text-slate-900">

              Continue Your

              <span className="block text-[#16B7A8]">

                Healthcare Journey

              </span>

            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">

              Login to access your medicines, AI assistant,
              prescriptions and pharmacy dashboard.

            </p>

            {/* Features */}

            <div className="mt-12 space-y-5">

              <div className="flex items-center gap-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#16B7A8] text-2xl text-white">

                  <FaCapsules />

                </div>

                <div>

                  <h3 className="font-bold">

                    Genuine Medicines

                  </h3>

                  <p className="mt-1 text-slate-500">

                    Trusted pharmacies across Bangladesh.

                  </p>

                </div>

              </div>

              <div className="flex items-center gap-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#16B7A8] text-2xl text-white">

                  <FaRobot />

                </div>

                <div>

                  <h3 className="font-bold">

                    AI Health Assistant

                  </h3>

                  <p className="mt-1 text-slate-500">

                    Ask medicine related questions instantly.

                  </p>

                </div>

              </div>

              <div className="flex items-center gap-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#16B7A8] text-2xl text-white">

                  <FaTruckMedical />

                </div>

                <div>

                  <h3 className="font-bold">

                    Fast Delivery

                  </h3>

                  <p className="mt-1 text-slate-500">

                    Quick delivery from verified pharmacies.

                  </p>

                </div>

              </div>

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .5 }}
          >

            <div className="rounded-[32px] border border-slate-200 bg-white p-10 shadow-[0_20px_70px_rgba(0,0,0,.08)]">

              <div className="text-center">

                <h2 className="text-4xl font-black text-slate-900">

                  Login

                </h2>

                <p className="mt-3 text-slate-500">

                  Welcome back! Login to continue.

                </p>

              </div>

              <Form onSubmit={onSubmit} className="mt-10 space-y-6 w-full">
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
                    startcontent={
                      <FaEnvelope className="text-slate-400" />
                    }
                    className="w-full"
                    classnames={{
                      inputWrapper:
                        "h-14 border border-slate-300 hover:border-[#16B7A8] group-data-[focus=true]:border-[#16B7A8]",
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
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    size="lg"
                    radius="lg"
                    variant="bordered"
                    className="w-full"
                    classnames={{
                      inputWrapper:
                        "h-14 border border-slate-300 hover:border-[#16B7A8] group-data-[focus=true]:border-[#16B7A8]",
                    }}
                  />

                </div>


                {/* Login Button */}

                <Button
                  type="submit"
                  size="lg"
                  className="h-14 w-full rounded-2xl bg-[#16B7A8] text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#11998D] hover:shadow-xl"
                >

                  Login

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
                  size="lg"
                  onClick={handleGoogleLogin}
                  className="h-14 w-full rounded-2xl border border-[#16B7A8] text-black font-semibold transition-all duration-300 hover:bg-[#16B7A8] hover:text-white"
                >

                  <FaGoogle className="text-lg" />

                  Continue with Google

                </Button>

                {/* Register */}

                <div className="pt-2 text-center">

                  <p className="flex items-center justify-center gap-2 text-slate-600">

                    Don&apos;t have an account?

                    <Link
                      href="/auth/register"
                      className="font-semibold text-[#16B7A8] transition hover:text-[#0F4C81]"
                    >
                      Register
                    </Link>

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
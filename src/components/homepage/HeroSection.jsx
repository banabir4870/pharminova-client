"use client";

import { motion } from "framer-motion";
import { Button, Input } from "@heroui/react";
import { FaArrowRight, FaSearch } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section id="banner" className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-white to-blue-50">

      {/* Background Blur */}

      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-cyan-200/40 blur-[120px]" />

      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-200/40 blur-[120px]" />

      <div className="mx-auto flex min-h-[85vh] max-w-[1500px] items-center px-6 py-20">

        {/* ====================================================== */}
        {/* LEFT SIDE */}
        {/* ====================================================== */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          className="w-full lg:w-1/2"
        >

          {/* Badge */}

          <motion.div

            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .2 }}

            className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white px-5 py-2 shadow-sm"

          >

            <span className="text-xl">
              💊
            </span>

            <span className="text-sm font-semibold text-[#16B7A8]">

              Trusted Online Pharmacy

            </span>

          </motion.div>

          {/* Heading */}

          <motion.h1

            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}

            transition={{
              delay: .3,
              duration: .8
            }}

            className="max-w-2xl text-5xl font-black leading-tight text-slate-900 lg:text-7xl"

          >

            Your Health,

            <span className="block text-[#16B7A8]">

              Our Innovation

            </span>

          </motion.h1>

          {/* Description */}

          <motion.p

            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}

            transition={{
              delay: .5
            }}

            className="mt-7 max-w-xl text-lg leading-8 text-slate-600"

          >

            PharmInova helps you discover trusted medicines,
            compare prices, connect with licensed pharmacists,
            and get instant AI-powered healthcare assistance—
            all from one secure platform.

          </motion.p>

          {/* Search */}

          <motion.div

            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}

            transition={{
              delay: .7
            }}

            className="mt-10 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-xl md:flex-row"

          >

            <Input
              placeholder="Search medicine..."
              radius="lg"
              size="lg"
              startcontent={
                <FaSearch className="text-slate-400" />
              }
              className="flex-1"
            />

            <Button

              size="lg"

              endcontent={<FaArrowRight />}

              className="bg-[#16B7A8] px-8 font-semibold text-white"

            >

              Search

            </Button>

          </motion.div>

          {/* CTA */}

          <motion.div

            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}

            transition={{
              delay: .9
            }}

            className="mt-10 flex flex-wrap gap-5"

          >

            <Link href={'/all-medicines'}>
              <Button

                size="lg"

                className="bg-[#0F4C81] px-8 text-white font-semibold"

              >

                Explore Medicines

              </Button>
            </Link>

            <Link href={'/ask-ai'}>
              <Button

                size="lg"

                variant="bordered"

                className="border-[#16B7A8] text-[#16B7A8] font-semibold"

              >

                Ask AI

              </Button>
            </Link>

          </motion.div>

          {/* Statistics */}

          <motion.div

            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}

            transition={{
              delay: 1.1
            }}

            className="mt-14 grid grid-cols-3 gap-8"

          >

            <div>

              <h2 className="text-4xl font-black text-[#0F4C81]">

                10K+

              </h2>

              <p className="mt-2 text-slate-600">

                Medicines

              </p>

            </div>

            <div>

              <h2 className="text-4xl font-black text-[#0F4C81]">

                500+

              </h2>

              <p className="mt-2 text-slate-600">

                Pharmacists

              </p>

            </div>

            <div>

              <h2 className="text-4xl font-black text-[#0F4C81]">

                24/7

              </h2>

              <p className="mt-2 text-slate-600">

                AI Support

              </p>

            </div>

          </motion.div>

        </motion.div>
        {/* ====================================================== */}
        {/* RIGHT SIDE */}
        {/* ====================================================== */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative mt-20 hidden w-1/2 items-center justify-center lg:flex"
        >
          {/* Main Circle Background */}

          <div className="absolute h-[620px] w-[620px] rounded-full bg-gradient-to-br from-cyan-100 via-white to-blue-100" />

          <div className="absolute h-[520px] w-[520px] rounded-full border border-cyan-200" />

          {/* Doctor Image */}

          <motion.img
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: "easeInOut",
            }}
            src="/doctor.png"
            alt="Doctor"
            className="relative z-20 h-150 object-contain"
          />

          {/* Medicine Card */}

          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
            className="absolute left-5 top-20 z-30 w-60 rounded-3xl bg-white p-5 shadow-2xl"
          >
            <div className="flex items-center gap-4">

              <Image
                src="/para.png"
                alt=""
                width={64}
                height={64}
                className="h-16 w-16 rounded-2xl object-contain"
              />

              <div>

                <h3 className="font-bold text-slate-800">
                  Paracetamol
                </h3>

                <p className="text-sm text-slate-500">
                  Fast Pain Relief
                </p>

                <span className="mt-2 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  In Stock
                </span>

              </div>

            </div>
          </motion.div>

          {/* AI Card */}

          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 3.5,
            }}
            className="absolute bottom-28 right-0 z-30 w-72 rounded-3xl bg-white p-5 shadow-2xl"
          >
            <div className="flex items-center gap-3">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#16B7A8] text-3xl">

                🤖

              </div>

              <div>

                <h3 className="font-bold text-slate-800">
                  PharmInova AI
                </h3>

                <p className="text-sm text-slate-500">
                  Ask medicine questions instantly.
                </p>

              </div>

            </div>
          </motion.div>

          {/* Floating Capsule */}

          <motion.img
            animate={{
              y: [0, -18, 0],
              rotate: [0, 8, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 5,
            }}
            src="/capsule.png"
            alt="??"
            className="absolute right-8 top-16 z-10 h-16"
          />

          {/* Floating Tablet */}

          <motion.img
            animate={{
              y: [0, 15, 0],
              rotate: [0, -12, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 6,
            }}
            src="/tablet.png"
            alt="??"
            className="absolute bottom-16 left-16 z-10 h-14"
          />

          {/* Decorative Blur */}

          <div className="absolute bottom-12 right-20 h-32 w-32 rounded-full bg-cyan-300/40 blur-3xl" />

          <div className="absolute left-10 top-32 h-28 w-28 rounded-full bg-blue-300/30 blur-3xl" />
        </motion.div>

      </div>

    </section>
  );
}
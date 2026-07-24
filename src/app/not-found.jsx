"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { Button } from "@heroui/react";

import {
  FaHome,
  FaSearch,
  FaArrowLeft,
  FaCapsules,
} from "react-icons/fa";

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-gradient-to-br from-cyan-50 via-white to-blue-50 px-6 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">

      <div className="mx-auto max-w-3xl text-center">

        {/* Icon */}

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-r from-[#16B7A8] to-[#0F4C81] shadow-2xl"
        >
          <FaCapsules className="text-5xl text-white" />
        </motion.div>

        {/* 404 */}

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .15 }}
          className="mt-10 text-7xl font-black tracking-tight text-[#16B7A8] md:text-9xl"
        >
          404
        </motion.h1>

        {/* Title */}

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .25 }}
          className="mt-6 text-3xl font-black text-foreground md:text-5xl"
        >
          Page Not Found
        </motion.h2>

        {/* Description */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .35 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-default-600"
        >
          Sorry, the page you are looking for doesn't exist, has been
          moved, or the URL may be incorrect.
        </motion.p>

        {/* Buttons */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .45 }}
          className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row"
        >
          <Link href="/">
            <Button
              size="lg"
              startContent={<FaHome />}
              className="bg-[#16B7A8] px-8 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-[#11998d]"
            >
              Back to Home
            </Button>
          </Link>

          <Link href="/all-medicines">
            <Button
              size="lg"
              variant="bordered"
              startContent={<FaSearch />}
              className="border-[#16B7A8] px-8 font-semibold text-[#16B7A8] transition-all duration-300 hover:bg-[#16B7A8] hover:text-white"
            >
              Explore Medicines
            </Button>
          </Link>

        </motion.div>

        {/* Go Back */}

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .55 }}
          onClick={() => window.history.back()}
          className="mx-auto mt-10 flex items-center gap-2 font-medium text-default-500 transition hover:text-[#16B7A8]"
        >
          <FaArrowLeft />
          Go Back
        </motion.button>

      </div>

    </section>
  );
}
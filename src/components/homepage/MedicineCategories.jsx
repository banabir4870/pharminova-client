"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { Button } from "@heroui/react";

import {
  FaArrowRight,
  FaCapsules,
  FaHeartbeat,
  FaLeaf,
  FaBaby,
  FaSyringe,
  FaPills,
} from "react-icons/fa";

import { MdBloodtype } from "react-icons/md";
import { GiMedicines } from "react-icons/gi";

// =======================================================

const categories = [
  {
    id: 1,
    title: "Pain Relief",
    icon: FaCapsules,
    total: 245,
    description:
      "Pain killers, fever relief and headache medicines.",
  },
  {
    id: 2,
    title: "Diabetes",
    icon: MdBloodtype,
    total: 138,
    description:
      "Medicines for diabetes management and sugar control.",
  },
  {
    id: 3,
    title: "Heart Care",
    icon: FaHeartbeat,
    total: 112,
    description:
      "Medicines and supplements for heart health.",
  },
  {
    id: 4,
    title: "Vitamin",
    icon: FaPills,
    total: 186,
    description:
      "Daily vitamins and nutritional supplements.",
  },
  {
    id: 5,
    title: "Antibiotics",
    icon: FaSyringe,
    total: 81,
    description:
      "Prescription antibiotics from trusted brands.",
  },
  {
    id: 6,
    title: "Herbal",
    icon: FaLeaf,
    total: 63,
    description:
      "Natural herbal healthcare and wellness products.",
  },
  {
    id: 7,
    title: "Baby Care",
    icon: FaBaby,
    total: 149,
    description:
      "Medicines and nutrition for babies and infants.",
  },
  {
    id: 8,
    title: "General Medicine",
    icon: GiMedicines,
    total: 312,
    description:
      "Everyday healthcare medicines for all ages.",
  },
];

// =======================================================

export default function MedicineCategories() {
  return (
    <section className="bg-slate-50 py-24">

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

            <FaCapsules className="text-[#16B7A8]" />

            <span className="font-semibold text-[#16B7A8]">
              Browse Categories
            </span>

          </div>

          <h2 className="text-4xl font-black text-slate-900 md:text-5xl">

            Find Medicines By Category

          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">

            Explore medicines organized into carefully selected
            categories to help you quickly find the healthcare
            products you need.

          </p>

        </motion.div>

        {/* Categories */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {categories.map((category) => {

            const Icon = category.icon;

            return (

              <motion.div
                key={category.id}
                whileHover={{
                  y: -10,
                }}
                transition={{
                  duration: .3,
                }}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-[#16B7A8] hover:shadow-2xl"
              >

                {/* Icon */}

                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-cyan-50 text-4xl text-[#16B7A8] transition duration-300 group-hover:scale-110 group-hover:bg-[#16B7A8] group-hover:text-white">

                  <Icon />

                </div>

                {/* Category */}

                <h3 className="text-2xl font-bold text-slate-900">

                  {category.title}

                </h3>

                <p className="mt-2 text-sm font-medium text-[#16B7A8]">

                  {category.total} Medicines

                </p>

                <p className="mt-5 leading-7 text-slate-600">

                  {category.description}

                </p>
                {/* Explore Button */}

                <Link
                  href={`/categories/${category.title
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-[#16B7A8] transition-all duration-300 group-hover:gap-4"
                >
                  Explore Category

                  <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
                </Link>

              </motion.div>

            );

          })}

        </div>

        {/* Bottom CTA */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="mt-20 rounded-[32px] bg-gradient-to-r from-[#0F4C81] to-[#16B7A8] px-10 py-14 text-center text-white"
        >

          <h2 className="text-3xl font-black md:text-4xl">

            Can&apos;t Find Your Medicine?

          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-cyan-100">

            Browse our complete medicine collection and discover
            thousands of authentic healthcare products from trusted
            pharmacies across Bangladesh.

          </p>
          <Link href="/all-medicines">
            <Button
              size="lg"
              endcontent={<FaArrowRight />}
              className="mt-8 bg-white px-8 font-semibold text-[#0F4C81] hover:scale-105"
            >
              View All Medicines
            </Button>
          </Link>

        </motion.div>

      </div>

    </section>
  );
}
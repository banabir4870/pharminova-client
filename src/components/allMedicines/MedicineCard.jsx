"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { Button, Chip } from "@heroui/react";

import {
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
  FaCapsules,
  FaIndustry,
  FaArrowRight,
} from "react-icons/fa";

export default function MedicineCard({ medicine }) {
  const {
    _id,
    name,
    image,
    category,
    manufacturer,
    company,
    price,
    rating,
    stock,
    prescription,
    prescriptionRequired,
  } = medicine;

  const displayManufacturer = manufacturer || company || "Unknown Seller";
  const displayPrescription = prescription !== undefined ? prescription : prescriptionRequired;

  const renderStars = (rating) => {
    const stars = [];

    for (let i = 1; i <= 5; i++) {
      if (rating >= i) {
        stars.push(
          <FaStar
            key={i}
            className="text-yellow-400"
          />
        );
      } else if (rating >= i - 0.5) {
        stars.push(
          <FaStarHalfAlt
            key={i}
            className="text-yellow-400"
          />
        );
      } else {
        stars.push(
          <FaRegStar
            key={i}
            className="text-yellow-400"
          />
        );
      }
    }

    return stars;
  };

  return (
    <motion.div
      whileHover={{
        y: -8,
      }}
      transition={{
        duration: .3,
      }}
      className="group overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-lg transition-all duration-300 hover:shadow-2xl"
    >

      {/* Image */}

      <div className="relative overflow-hidden">

        <Image
          src={image}
          alt={name}
          width={600}
          height={400}
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Category */}

        <Chip
          className="absolute left-5 top-5 bg-[#16B7A8] text-white"
        >
          {category}
        </Chip>

        {/* Prescription */}

        <Chip
          color={displayPrescription ? "danger" : "success"}
          variant="flat"
          className="absolute right-5 top-5"
        >
          {displayPrescription
            ? "Prescription"
            : "OTC"}
        </Chip>

      </div>

      {/* Content */}

      <div className="p-6">

        {/* Rating */}

        <div className="flex items-center justify-between">

          <div className="flex gap-1">

            {renderStars(rating)}

          </div>

          <span className="font-bold text-[#16B7A8]">

            {rating}

          </span>

        </div>

        {/* Name */}

        <h2 className="mt-5 text-2xl font-black text-slate-900">

          {name}

        </h2>

        {/* Manufacturer */}

        <div className="mt-4 flex items-center gap-2 text-slate-500">

          <FaIndustry />

          <span>

            {displayManufacturer}

          </span>

        </div>

        {/* Description */}

        <p className="mt-5 leading-7 text-slate-600">

          High quality genuine medicine from verified
          pharmacists. Safe, effective and trusted by
          thousands of customers.

        </p>
                {/* Price & Stock */}

        <div className="mt-8 flex items-center justify-between">

          <div>

            <p className="text-sm text-slate-500">

              Price

            </p>

            <h3 className="text-3xl font-black text-[#16B7A8]">

              ৳ {price}

            </h3>

          </div>

          <div className="text-right">

            <p className="text-sm text-slate-500">

              Availability

            </p>

            <Chip
              color={stock > 20 ? "success" : stock > 0 ? "warning" : "danger"}
              variant="flat"
            >
              {stock > 20
                ? "In Stock"
                : stock > 0
                ? "Limited Stock"
                : "Out of Stock"}
            </Chip>

          </div>

        </div>

        {/* Stock */}

        <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">

          <FaCapsules className="text-[#16B7A8]" />

          <span>

            {stock} Units Available

          </span>

        </div>

        {/* Divider */}

        <div className="my-6 h-px bg-slate-200" />

        {/* Actions */}

        <div className="flex gap-4">

          <Link href={`/medicine/${_id}`} className="flex-1">
            <Button
              endContent={<FaArrowRight />}
              className="h-12 w-full rounded-xl bg-[#16B7A8] font-semibold text-white transition-all duration-300 hover:bg-[#129b8f]"
            >
              View Details
            </Button>
          </Link>
        </div>

      </div>

    </motion.div>
  );
}
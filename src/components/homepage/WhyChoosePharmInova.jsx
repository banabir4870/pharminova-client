"use client";

import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaTruck,
  FaRobot,
  FaUserMd,
  FaLock,
  FaStar,
} from "react-icons/fa";

// =====================================================

const features = [
  {
    id: 1,
    title: "Genuine Medicines",
    icon: FaShieldAlt,
    description:
      "We partner only with licensed pharmacies to ensure every medicine is 100% authentic and safe.",
    color: "bg-cyan-50",
  },
  {
    id: 2,
    title: "Fast Delivery",
    icon: FaTruck,
    description:
      "Receive your medicines quickly with reliable nationwide delivery service.",
    color: "bg-blue-50",
  },
  {
    id: 3,
    title: "AI Medicine Assistant",
    icon: FaRobot,
    description:
      "Get instant AI-powered guidance about medicines, precautions and healthcare information.",
    color: "bg-teal-50",
  },
  {
    id: 4,
    title: "Verified Pharmacists",
    icon: FaUserMd,
    description:
      "Every pharmacist is manually verified before being allowed to sell medicines.",
    color: "bg-cyan-50",
  },
  {
    id: 5,
    title: "Secure Transactions",
    icon: FaLock,
    description:
      "Your personal information and checkout process remain fully protected.",
    color: "bg-blue-50",
  },
  {
    id: 6,
    title: "Trusted Service",
    icon: FaStar,
    description:
      "Thousands of customers trust PharmInova for reliable medicines and healthcare support.",
    color: "bg-teal-50",
  },
];

// =====================================================

export default function WhyChoosePharmInova() {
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

          <span className="inline-flex rounded-full bg-cyan-100 px-5 py-2 font-semibold text-[#16B7A8]">

            Why Choose PharmInova

          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 md:text-5xl">

            Your Trusted Partner for
            <span className="block text-[#16B7A8]">
              Better Healthcare
            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">

            We combine trusted pharmacies, modern technology,
            and AI-powered healthcare assistance to deliver a
            safer, smarter and more convenient pharmacy experience.

          </p>

        </motion.div>

        {/* Feature Cards */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {

            const Icon = feature.icon;

            return (

              <motion.div
                key={feature.id}
                whileHover={{
                  y: -10,
                }}
                transition={{
                  duration: .3,
                }}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-[#16B7A8] hover:shadow-2xl"
              >

                {/* Background Glow */}

                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-100 opacity-0 blur-3xl transition-all duration-500 group-hover:opacity-100" />

                {/* Icon */}

                <div
                  className={`relative z-10 mb-7 flex h-20 w-20 items-center justify-center rounded-3xl ${feature.color} text-4xl text-[#16B7A8] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#16B7A8] group-hover:text-white`}
                >
                  <Icon />
                </div>

                {/* Content */}

                <h3 className="relative z-10 text-2xl font-bold text-slate-900">

                  {feature.title}

                </h3>

                <p className="relative z-10 mt-5 leading-8 text-slate-600">

                  {feature.description}

                </p>
                                {/* Learn More */}

                <button className="relative z-10 mt-8 inline-flex items-center gap-2 font-semibold text-[#16B7A8] transition-all duration-300 group-hover:gap-4">

                  Learn More

                  <span className="transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>

                </button>

              </motion.div>

            );

          })}

        </div>

        {/* ====================================================== */}
        {/* Statistics */}
        {/* ====================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="mt-24 rounded-[32px] bg-gradient-to-r from-[#0F4C81] via-[#155d91] to-[#16B7A8] px-10 py-14 text-white"
        >

          <div className="grid gap-10 text-center md:grid-cols-2 lg:grid-cols-4">

            <div>

              <h2 className="text-5xl font-black">
                10K+
              </h2>

              <p className="mt-3 text-cyan-100">
                Medicines Available
              </p>

            </div>

            <div>

              <h2 className="text-5xl font-black">
                500+
              </h2>

              <p className="mt-3 text-cyan-100">
                Verified Pharmacists
              </p>

            </div>

            <div>

              <h2 className="text-5xl font-black">
                25K+
              </h2>

              <p className="mt-3 text-cyan-100">
                Happy Customers
              </p>

            </div>

            <div>

              <h2 className="text-5xl font-black">
                24/7
              </h2>

              <p className="mt-3 text-cyan-100">
                AI Healthcare Support
              </p>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
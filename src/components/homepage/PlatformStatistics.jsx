"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { motion } from "framer-motion";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import {
  FaUsers,
  FaCapsules,
  FaUserMd,
  FaShoppingBag,
} from "react-icons/fa";

const API = process.env.NEXT_PUBLIC_API_URL;

function formatNum(n) {
  if (!n && n !== 0) return "—";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K+";
  return n.toString();
}

export default function PlatformStatistics() {
  const { data: stats } = useQuery({
    queryKey: ["platform-stats"],
    queryFn: async () => {
      const { data } = await axios.get(`${API}/stats`);
      return data;
    },
    staleTime: 5 * 60 * 1000, // cache 5 min
  });

  const chartData = [
    { name: "Customers", value: stats?.users?.customers || 0 },
    { name: "Medicines", value: stats?.medicines?.approved || 0 },
    { name: "Pharmacists", value: stats?.users?.pharmacists || 0 },
    { name: "Orders", value: stats?.orders?.total || 0 },
  ];

  const summaryData = [
    {
      id: 1,
      title: "Happy Customers",
      value: formatNum(stats?.users?.customers),
      icon: FaUsers,
    },
    {
      id: 2,
      title: "Medicines",
      value: formatNum(stats?.medicines?.approved),
      icon: FaCapsules,
    },
    {
      id: 3,
      title: "Verified Pharmacists",
      value: formatNum(stats?.users?.pharmacists),
      icon: FaUserMd,
    },
    {
      id: 4,
      title: "Orders Placed",
      value: formatNum(stats?.orders?.total),
      icon: FaShoppingBag,
    },
  ];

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

          <span className="inline-flex rounded-full bg-cyan-100 px-5 py-2 font-semibold text-[#16B7A8]">

            Platform Statistics

          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 md:text-5xl">

            Growing with Trust Every Day

          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">

            Thousands of customers rely on PharmInova for genuine
            medicines, trusted pharmacists and secure healthcare
            services across Bangladesh.

          </p>

        </motion.div>

        {/* Chart */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-lg"
        >

          <h3 className="mb-8 text-center text-2xl font-bold text-slate-800">

            PharmInova Live Overview

          </h3>

          <ResponsiveContainer
            width="100%"
            height={420}
          >

            <BarChart
              data={chartData}
              margin={{
                top: 10,
                right: 20,
                left: 10,
                bottom: 10,
              }}
            >

              <CartesianGrid
                strokeDasharray="4 4"
              />

              <XAxis
                dataKey="name"
              />

              <YAxis />

              <Tooltip />
                            <Bar
                dataKey="value"
                fill="#16B7A8"
                radius={[12, 12, 0, 0]}
                maxBarSize={70}
              />

            </BarChart>

          </ResponsiveContainer>

        </motion.div>

        {/* ========================================= */}
        {/* Summary Cards */}
        {/* ========================================= */}

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {summaryData.map((item) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: .5 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-[#16B7A8] hover:shadow-xl"
              >

                {/* Icon */}

                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#16B7A8] to-[#0F4C81] text-4xl text-white transition-all duration-300 group-hover:rotate-6 group-hover:scale-110">

                  <Icon />

                </div>

                {/* Value */}

                <h3 className="text-4xl font-black text-[#0F4C81]">

                  {item.value}

                </h3>

                {/* Title */}

                <p className="mt-3 text-lg font-semibold text-slate-700">

                  {item.title}

                </p>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>

  );
}
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { Button } from "@heroui/react";

import {
  FaQuestionCircle,
  FaPlus,
  FaMinus,
} from "react-icons/fa";
import Link from "next/link";

const faqs = [
  {
    id: 1,
    question: "How can I order medicines from PharmInova?",
    answer:
      "Simply browse medicines, add your desired products to the cart, and proceed to checkout. After placing your order, your medicines will be prepared and delivered to your selected address.",
  },
  {
    id: 2,
    question: "Are all medicines available on PharmInova genuine?",
    answer:
      "Yes. Every medicine listed on PharmInova comes from verified and licensed pharmacists to ensure authenticity, safety, and quality.",
  },
  {
    id: 3,
    question: "Who can sell medicines on this platform?",
    answer:
      "Only registered pharmacists with verified credentials can list and manage medicines on PharmInova. Normal users cannot sell medicines.",
  },
  {
    id: 4,
    question: "How does the Ask AI feature work?",
    answer:
      "Ask AI provides medicine information, dosage guidance, precautions, and general healthcare knowledge. It is designed for educational purposes only and does not replace professional medical advice.",
  },
  {
    id: 5,
    question: "Can I review a medicine after purchasing?",
    answer:
      "Yes. After successfully purchasing a medicine, you can leave ratings and reviews to help other customers make informed decisions.",
  },
  {
    id: 6,
    question: "Is my personal information secure?",
    answer:
      "Absolutely. PharmInova uses secure authentication and encrypted communication to keep your account and personal information protected.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(1);

  const toggle = (id) => {
    setOpen(open === id ? null : id);
  };

  return (
    <section id="faq" className="bg-background py-24">

      <div className="mx-auto max-w-5xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >

          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-100 px-5 py-2">

            <FaQuestionCircle className="text-[#16B7A8]" />

            <span className="font-semibold text-[#16B7A8]">
              Frequently Asked Questions
            </span>

          </div>

          <h2 className="mt-6 text-4xl font-black text-foreground md:text-5xl">
            Have Questions?
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-default-600">
            Find answers to the most commonly asked questions about
            PharmInova, medicine ordering, pharmacists, AI assistance,
            and account security.
          </p>

        </motion.div>

        {/* FAQ */}

        <div className="space-y-5">

          {faqs.map((faq) => (

            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden rounded-3xl border border-default-200 bg-content1 shadow-md transition-all duration-300 hover:border-[#16B7A8] hover:shadow-xl"
            >

              <button
                onClick={() => toggle(faq.id)}
                className="flex w-full items-center justify-between px-8 py-6 text-left transition hover:bg-default-100"
              >

                <h3 className="pr-5 text-lg font-bold text-foreground">
                  {faq.question}
                </h3>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#16B7A8] text-white">

                  {open === faq.id ? (
                    <FaMinus />
                  ) : (
                    <FaPlus />
                  )}

                </div>

              </button>

              <AnimatePresence>

                {open === faq.id && (

                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: "auto",
                      opacity: 1,
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                  >

                    <div className="border-t border-default-200 px-8 py-6">

                      <p className="leading-8 text-default-600">
                        {faq.answer}
                      </p>

                    </div>

                  </motion.div>

                )}

              </AnimatePresence>

            </motion.div>

          ))}

        </div>

        {/* Bottom CTA */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 overflow-hidden rounded-[32px] bg-gradient-to-r from-[#0F4C81] via-[#1565A5] to-[#16B7A8] p-10 text-center text-white"
        >

          <h3 className="text-3xl font-black md:text-4xl">
            Still Have Questions?
          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-cyan-50">
            Can't find the answer you're looking for? Our support
            team is always ready to help you with your medicine
            orders, pharmacist services, and AI assistance.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <Link href="#contact">
              <Button
                size="lg"
                className="bg-white px-8 font-semibold text-[#16B7A8] transition-all duration-300 hover:scale-105"
              >
                Contact Support
              </Button>
            </Link>
            <Link href={'/ask-ai'}>
              <Button
                size="lg"
                variant="bordered"
                className="border-white px-8 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#16B7A8]"
              >
                Ask AI
              </Button>
            </Link>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
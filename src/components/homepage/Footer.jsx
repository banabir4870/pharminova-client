"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import {
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

// =======================================

const quickLinks = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "All Medicines",
    href: "/all-medicines",
  },
  {
    title: "Ask AI",
    href: "/ask-ai",
  },
  {
    title: "About",
    href: "#banner",
  },
];

const customerLinks = [
  {
    title: "My Cart",
    href: "/user/my-cart",
  },
  {
    title: "Profile",
    href: "/user/user-profile",
  },
  {
    title: "Reviews",
    href: "#reviews",
  },
];

const supportLinks = [
  {
    title: "Contact",
    href: "#contact",
  },
  {
    title: "FAQ",
    href: "#faq",
  },
  {
    title: "Privacy Policy",
    href: "/",
  },
  {
    title: "Terms & Conditions",
    href: "",
  },
];

// =======================================

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-[#071C2F] text-white">

      {/* Glow */}

      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#16B7A8]/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1500px] px-6 pt-20">

        <div className="grid gap-12 lg:grid-cols-5">

          {/* ================================= */}
          {/* Logo */}
          {/* ================================= */}

          <div className="lg:col-span-2">

            <Link
              href="/"
              className="inline-block"
            >
              <Image
                src="/pharm_inova_logo.png"
                alt="PharmInova"
                width={210}
                height={70}
              />
            </Link>

            <p className="mt-6 max-w-md leading-8 text-slate-300">

              PharmInova is your trusted online pharmacy platform,
              connecting customers with verified pharmacists,
              genuine medicines, and AI-powered healthcare
              assistance.

            </p>

            {/* Social */}

            <div className="mt-8 flex gap-4">

              {[
                FaFacebookF,
                FaInstagram,
                FaLinkedinIn,
                FaGithub,
              ].map((Icon, index) => (
                <motion.a
                  key={index}
                  whileHover={{
                    y: -5,
                    scale: 1.1,
                  }}
                  href="#"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl transition hover:bg-[#16B7A8]"
                >
                  <Icon />
                </motion.a>
              ))}

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="mb-6 text-xl font-bold">

              Quick Links

            </h3>

            <div className="space-y-4">

              {quickLinks.map((link) => (

                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-slate-300 transition hover:text-[#16B7A8]"
                >
                  {link.title}
                </Link>

              ))}

            </div>

          </div>

          {/* Customer */}

          <div>

            <h3 className="mb-6 text-xl font-bold">

              Customer

            </h3>

            <div className="space-y-4">

              {customerLinks.map((link) => (

                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-slate-300 transition hover:text-[#16B7A8]"
                >
                  {link.title}
                </Link>

              ))}

            </div>

          </div>

          {/* Support */}

          <div>

            <h3 className="mb-6 text-xl font-bold">

              Support

            </h3>

            <div className="space-y-4">

              {supportLinks.map((link) => (

                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-slate-300 transition hover:text-[#16B7A8]"
                >
                  {link.title}
                </Link>

              ))}

            </div>

          </div>

        </div>
                {/* ================================= */}
        {/* Contact Information */}
        {/* ================================= */}

        <div className="mt-20 grid gap-10 rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-lg lg:grid-cols-2">

          {/* Left */}

          <div>

            <h3 className="text-3xl font-black text-white">

              Contact Us

            </h3>

            <p className="mt-4 max-w-lg leading-8 text-slate-300">

              Need help with your medicine order or have a question
              about our services? Our support team is always ready to
              assist you.

            </p>

            <div className="mt-8 space-y-5">

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16B7A8]/20">

                  <FaMapMarkerAlt className="text-[#16B7A8]" />

                </div>

                <div>

                  <p className="font-semibold">

                    Address

                  </p>

                  <p className="text-slate-300">

                    Dhaka, Bangladesh

                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16B7A8]/20">

                  <FaEnvelope className="text-[#16B7A8]" />

                </div>

                <div>

                  <p className="font-semibold">

                    Email

                  </p>

                  <p className="text-slate-300">

                    support@pharminova.com

                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16B7A8]/20">

                  <FaPhoneAlt className="text-[#16B7A8]" />

                </div>

                <div>

                  <p className="font-semibold">

                    Phone

                  </p>

                  <p className="text-slate-300">

                    +880 1700-000000

                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Right */}

          <div className="rounded-3xl bg-gradient-to-br from-[#0F4C81] to-[#16B7A8] p-8">

            <h3 className="text-3xl font-black text-white">

              Stay Connected

            </h3>

            <p className="mt-4 leading-8 text-cyan-100">

              Follow PharmInova for the latest healthcare news,
              genuine medicine updates, and AI-powered health tips.

            </p>

            <Link
              href="/explore-medicines"
              className="mt-8 inline-flex rounded-2xl bg-white px-8 py-4 font-bold text-[#16B7A8] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Explore Medicines
            </Link>

          </div>

        </div>

        {/* ================================= */}
        {/* Bottom Footer */}
        {/* ================================= */}

        <div className="mt-16 border-t border-white/10 py-8">

          <div className="flex flex-col items-center justify-between gap-5 text-center lg:flex-row">

            <p className="text-slate-400">

              © {new Date().getFullYear()} <span className="font-semibold text-white">PharmInova</span>.
              All Rights Reserved.

            </p>

            <p className="text-slate-400">

              Made with ❤️ for Better Healthcare in Bangladesh

            </p>

          </div>

        </div>

      </div>

      {/* Scroll To Top */}

      <button
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#16B7A8] text-xl text-white shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#129b8f]"
      >

        ↑

      </button>

    </footer>
  );
}
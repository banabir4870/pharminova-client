"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { redirect, usePathname } from "next/navigation";

import { Button, Avatar } from "@heroui/react";

import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { authClient } from "@/lib/auth-client";


// ==========================================================


export default function Navbar() {
  const userData = authClient.useSession()
  const user = userData.data?.user;
  console.log("User Data:", user);
  const isLoggedIn = !!user;
  const role = user?.role;
  const pathname = usePathname();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ==========================================================

  const publicLinks = [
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
  ];

  const userLinks = [
    {
      title: "My Cart",
      href: "/user/my-cart",
    },
    {
      title: "Profile",
      href: "/user/user-profile",
    },
  ];

  const pharmacistLinks = [
    {
      title: "My Listings",
      href: "/pharmacist/my-listings",
    },
    {
      title: "Add Medicine",
      href: "/pharmacist/add-medicine",
    },
    {
      title: "Profile",
      href: "/pharmacist/pharmacist-profile",
    },
  ];

  const adminLinks = [
    {
      title: "Manage Users",
      href: "/admin/manage-users",
    },
    {
      title: "Manage Pharmacists",
      href: "/admin/manage-pharmacists",
    },
    {
      title: "Manage Medicines",
      href: "/admin/manage-medicines",
    },
  ];

  let privateLinks = [];

  if (role === "user") {
    privateLinks = userLinks;
  }

  if (role === "pharmacist") {
    privateLinks = pharmacistLinks;
  }

  if (role === "admin") {
    privateLinks = adminLinks;
  }

  const navLinks = [
    ...publicLinks,
    ...(isLoggedIn ? privateLinks : []),
  ];

  const activeClass = (href) =>
    pathname === href
      ? "text-[#16B7A8]"
      : "text-slate-700 hover:text-[#16B7A8]";

  const handleLogOut = async () => {
    await authClient.signOut()
    redirect('/auth/login')
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
        ? "bg-white shadow-md"
        : "bg-white border-b border-slate-200"
        }`}
    >
      <div className="mx-auto flex py-2 w-10/12 items-center justify-between">

        {/* ========================================================== */}
        {/* Left : Logo */}
        {/* ========================================================== */}

        <Link
          href="/"
          className="flex shrink-0 items-center"
        >
          <Image
            src="/pharm_inova_logo.png"
            alt="PharmInova"
            width={190}
            height={70}
            priority
            className="h-16 w-auto"
          />
        </Link>

        {/* ========================================================== */}
        {/* Center Navigation */}
        {/* ========================================================== */}

        <nav className="hidden lg:flex items-center gap-10">

          {navLinks.map((link) => (

            <Link
              key={link.href}
              href={link.href}
              className={`relative text-[15px] font-semibold transition-all duration-300 ${activeClass(
                link.href
              )}`}
            >

              {link.title}

              {pathname === link.href && (
                <span className="absolute -bottom-2 left-0 h-[3px] w-full rounded-full bg-[#16B7A8]" />
              )}

            </Link>

          ))}

        </nav>

        {/* ========================================================== */}
        {/* Right Side */}
        {/* ========================================================== */}

        <div className="hidden lg:flex items-center gap-4">

          {!isLoggedIn ? (
            <>
              <Link href="/auth/login">
                <Button
                  variant="outline"
                  className="border-[#0F4C81] px-6 font-semibold text-[#0F4C81]"
                >
                  LogIn
                </Button>
              </Link>

              <Link href="/auth/register">
                <Button
                  variant="primary"
                  className="bg-[#16B7A8] px-6 font-semibold text-white hover:bg-[#13a294]"
                >
                  Register
                </Button>
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-4">

              <Avatar size='md'>
                <Avatar.Image referrerPolicy="no-referrer" alt={user?.name} src={user?.image} />
                <Avatar.Fallback>{user?.name[0]}</Avatar.Fallback>
              </Avatar>

              <div>

                <h3 className="text-sm font-bold text-slate-800">
                  {user?.name}
                </h3>

                <p className="text-xs capitalize text-slate-500">
                  {user?.role}
                </p>

              </div>

              <Button
                color="danger"
                variant="danger-soft"
                className="font-semibold text-[#842029] hover:bg-[#f8d7da] border border-[#842029]"
                onClick={handleLogOut}
              >
                Logout
              </Button>

            </div>
          )}

        </div>

        {/* ========================================================== */}
        {/* Mobile Menu Button */}
        {/* ========================================================== */}

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 text-2xl text-[#0F4C81] lg:hidden"
        >
          {mobileMenuOpen ? (
            <HiOutlineX />
          ) : (
            <HiOutlineMenuAlt3 />
          )}
        </button>

      </div>
      {/* ========================================================== */}
      {/* Mobile Menu */}
      {/* ========================================================== */}

      <div
        className={`overflow-hidden border-t border-slate-200 bg-white transition-all duration-300 lg:hidden ${mobileMenuOpen ? "max-h-[700px]" : "max-h-0 border-none"
          }`}
      >
        <div className="space-y-2 px-6 py-5">

          {/* Mobile Navigation */}

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block rounded-xl px-4 py-3 text-base font-medium transition-all duration-300 ${pathname === link.href
                ? "bg-[#16B7A8]/10 text-[#16B7A8]"
                : "text-slate-700 hover:bg-slate-100 hover:text-[#16B7A8]"
                }`}
            >
              {link.title}
            </Link>
          ))}

          {/* ====================================== */}
          {/* Guest User */}
          {/* ====================================== */}

          {!isLoggedIn && (
            <div className="mt-6 space-y-3 border-t border-slate-200 pt-5">

              <Link href={'/auth/login'}>
                <Button
                  variant="bordered"
                  className="w-full border-[#0F4C81] font-semibold text-[#0F4C81]"
                  onPress={() => setMobileMenuOpen(false)}
                >
                  LogIn
                </Button>
              </Link>

              <Link href={'/auth/register'}>
                <Button
                  className="w-full bg-[#16B7A8] font-semibold text-white"
                  onPress={() => setMobileMenuOpen(false)}
                >
                  Register
                </Button>
              </Link>

            </div>
          )}

          {/* ====================================== */}
          {/* Logged In User */}
          {/* ====================================== */}

          {isLoggedIn && (
            <div className="mt-6 border-t border-slate-200 pt-5">

              <div className="mb-5 flex items-center gap-4">

                <Avatar size='md'>
                  <Avatar.Image referrerPolicy="no-referrer" alt={user?.name} src={user?.image} />
                  <Avatar.Fallback>{user?.name[0]}</Avatar.Fallback>
                </Avatar>

                <div>

                  <h3 className="text-base font-bold text-slate-800">
                    {user.name}
                  </h3>

                  <p className="text-sm capitalize text-slate-500">
                    {user.role}
                  </p>

                </div>

              </div>

              <Button
                color="danger"
                variant="danger-soft"
                className="w-full font-semibold border border-[#842029]"
                onClick={handleLogOut}
              >
                Logout
              </Button>

            </div>
          )}

        </div>
      </div>

    </header>
  );
}
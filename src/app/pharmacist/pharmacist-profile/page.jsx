"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import {
    FaUser,
    FaEnvelope,
    FaCapsules,
    FaCheckCircle,
    FaClock,
    FaTimesCircle,
    FaPlus,
    FaSignOutAlt,
} from "react-icons/fa";
import { Button, Skeleton } from "@heroui/react";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function PharmacistProfilePage() {
    const router = useRouter();
    const session = authClient.useSession();
    const user = session?.data?.user;

    const { data: listingsData, isLoading } = useQuery({
        queryKey: ["pharmacist-profile-listings", user?.id],
        queryFn: async () => {
            const { data } = await axios.get(`${API}/medicines`, {
                params: { sellerId: user.id, status: "all", limit: 100 }
            });
            return data;
        },
        enabled: !!user?.id,
    });

    const handleSignOut = async () => {
        await authClient.signOut();
        router.push("/");
    };

    if (session.isPending) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-[#16B7A8] border-t-transparent" />
            </div>
        );
    }

    if (!user || (user.role !== "pharmacist" && user.role !== "admin")) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-center">
                <div className="text-6xl mb-4">🚫</div>
                <h1 className="text-3xl font-black text-slate-800">Access Denied</h1>
                <p className="mt-2 text-slate-600">Only pharmacists can access this dashboard.</p>
                <Button className="mt-6 bg-[#16B7A8] text-white font-semibold" onClick={() => router.push("/")}>
                    Go Home
                </Button>
            </div>
        );
    }

    const medicines = listingsData?.medicines || [];
    const approved = medicines.filter((m) => m.status === "approved");
    const pending = medicines.filter((m) => m.status === "pending");
    const rejected = medicines.filter((m) => m.status === "rejected");
    const totalStock = medicines.reduce((sum, m) => sum + (m.stock || 0), 0);
    const joinDate = user.createdAt
        ? new Date(user.createdAt).toLocaleDateString([], { year: "numeric", month: "long" })
        : "Member";

    return (
        <main className="min-h-screen bg-slate-50 py-16 px-4 md:px-8">
            <div className="mx-auto max-w-5xl">
                {/* Profile Card */}
                <div className="mb-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
                    <div className="h-28 bg-gradient-to-r from-purple-500 to-[#0F4C81]" />
                    <div className="px-8 pb-8">
                        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 -mt-12 mb-6">
                            <div className="relative h-24 w-24 rounded-2xl border-4 border-white shadow-lg overflow-hidden bg-slate-100">
                                {user.image ? (
                                    <Image src={user.image} alt={user.name} fill className="object-cover" />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-500 to-[#0F4C81]">
                                        <FaUser className="text-white" size={36} />
                                    </div>
                                )}
                            </div>
                            <div className="flex gap-3">
                                <Link
                                    href="/pharmacist/add-medicine"
                                    className="flex items-center gap-2 rounded-2xl bg-[#16B7A8] px-5 py-2.5 text-sm font-bold text-white shadow-md hover:opacity-90 transition"
                                >
                                    <FaPlus size={11} />
                                    Add Medicine
                                </Link>
                                <button
                                    onClick={handleSignOut}
                                    className="flex items-center gap-2 rounded-2xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:border-red-300 hover:text-red-500 transition"
                                >
                                    <FaSignOutAlt size={13} />
                                    Sign Out
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
                            <div>
                                <h1 className="text-3xl font-black text-slate-900">{user.name}</h1>
                                <div className="mt-1.5 flex items-center gap-2 text-slate-500">
                                    <FaEnvelope size={13} />
                                    <span className="text-sm font-medium">{user.email}</span>
                                </div>
                                <div className="mt-3 flex items-center gap-2">
                                    <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-purple-700 capitalize">
                                        {user.role}
                                    </span>
                                    <span className="text-xs text-slate-400 font-medium">Joined {joinDate}</span>
                                </div>
                            </div>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
                                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center">
                                    <p className="text-2xl font-black text-slate-900">{medicines.length}</p>
                                    <p className="text-xs text-slate-500 font-semibold mt-0.5">Total</p>
                                </div>
                                <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-center">
                                    <p className="text-2xl font-black text-emerald-600">{approved.length}</p>
                                    <p className="text-xs text-slate-500 font-semibold mt-0.5">Approved</p>
                                </div>
                                <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4 text-center">
                                    <p className="text-2xl font-black text-blue-600">{pending.length}</p>
                                    <p className="text-xs text-slate-500 font-semibold mt-0.5">Pending</p>
                                </div>
                                <div className="rounded-2xl border border-rose-100 bg-rose-50 p-4 text-center">
                                    <p className="text-2xl font-black text-rose-600">{rejected.length}</p>
                                    <p className="text-xs text-slate-500 font-semibold mt-0.5">Rejected</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {[
                        { label: "My Listings", href: "/pharmacist/my-listings", icon: <FaCapsules size={18} />, color: "bg-purple-50 text-purple-600" },
                        { label: "Add Medicine", href: "/pharmacist/add-medicine", icon: <FaPlus size={18} />, color: "bg-cyan-50 text-[#16B7A8]" },
                        { label: `${approved.length} Approved`, href: "/pharmacist/my-listings", icon: <FaCheckCircle size={18} />, color: "bg-emerald-50 text-emerald-600" },
                        { label: `${pending.length} Pending`, href: "/pharmacist/my-listings", icon: <FaClock size={18} />, color: "bg-amber-50 text-amber-600" },
                    ].map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm hover:shadow-md hover:border-[#16B7A8]/40 transition"
                        >
                            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.color}`}>
                                {item.icon}
                            </div>
                            <span className="text-sm font-bold text-slate-800">{item.label}</span>
                        </Link>
                    ))}
                </div>

                {/* Recent Listings */}
                <div>
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-2xl font-black text-slate-900">Recent Listings</h2>
                        <Link href="/pharmacist/my-listings" className="text-sm font-bold text-[#16B7A8] hover:underline">
                            View All →
                        </Link>
                    </div>

                    {isLoading ? (
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {[1, 2, 3].map((i) => (
                                <Skeleton key={i} className="h-[88px] w-full rounded-2xl" />
                            ))}
                        </div>
                    ) : medicines.length === 0 ? (
                        <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-white py-20 text-center">
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                                <FaCapsules className="text-slate-400" size={28} />
                            </div>
                            <h3 className="text-xl font-black text-slate-700">No Listings Yet</h3>
                            <p className="mt-1 text-sm text-slate-400">Add your first medicine to get started.</p>
                            <Link
                                href="/pharmacist/add-medicine"
                                className="mt-5 rounded-2xl bg-[#16B7A8] px-6 py-2.5 text-sm font-bold text-white shadow-md hover:opacity-90 transition"
                            >
                                Add Medicine
                            </Link>
                        </div>
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {medicines.slice(0, 6).map((med) => (
                                <div
                                    key={med._id}
                                    className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition"
                                >
                                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-100 bg-slate-50">
                                        <Image
                                            src={med.image || "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800"}
                                            alt={med.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-black text-slate-800 text-sm truncate">{med.name}</h3>
                                        <p className="text-xs text-slate-500 mt-0.5">{med.category} · ৳{med.price}</p>
                                        <span className={`mt-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${med.status === "approved" ? "bg-emerald-50 text-emerald-700" : med.status === "pending" ? "bg-blue-50 text-blue-700" : "bg-rose-50 text-rose-700"}`}>
                                            {med.status === "approved" ? <FaCheckCircle size={9} /> : med.status === "pending" ? <FaClock size={9} /> : <FaTimesCircle size={9} />}
                                            {med.status.charAt(0).toUpperCase() + med.status.slice(1)}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
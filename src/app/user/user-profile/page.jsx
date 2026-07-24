"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import { Skeleton } from "@heroui/react";
import {
    FaUser,
    FaEnvelope,
    FaShoppingBag,
    FaCheckCircle,
    FaClock,
    FaTruck,
    FaTimes,
    FaBoxOpen,
    FaChevronRight,
    FaSignOutAlt,
} from "react-icons/fa";

const API = process.env.NEXT_PUBLIC_API_URL;

const STATUS_STYLES = {
    pending: "bg-blue-50 text-blue-700",
    processing: "bg-amber-50 text-amber-700",
    shipped: "bg-purple-50 text-purple-700",
    delivered: "bg-emerald-50 text-emerald-700",
    cancelled: "bg-red-50 text-red-700",
};

const STATUS_ICONS = {
    pending: <FaClock size={11} />,
    processing: <FaClock size={11} />,
    shipped: <FaTruck size={11} />,
    delivered: <FaCheckCircle size={11} />,
    cancelled: <FaTimes size={11} />,
};

function OrderCard({ order }) {
    const [expanded, setExpanded] = useState(false);
    const statusStyle = STATUS_STYLES[order.status] || "bg-slate-50 text-slate-700";
    const statusIcon = STATUS_ICONS[order.status];

    const date = new Date(order.createdAt).toLocaleDateString([], {
        year: "numeric",
        month: "short",
        day: "numeric",
    });

    return (
        <div id="profile" className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden hover:shadow-md transition">
            <div
                className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer"
                onClick={() => setExpanded(!expanded)}
            >
                <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-50">
                        <FaShoppingBag className="text-[#16B7A8]" size={14} />
                    </div>
                    <div className="min-w-0">
                        <p className="text-sm font-black text-slate-800 truncate">
                            Order #{order._id.toString().slice(-8).toUpperCase()}
                        </p>
                        <p className="text-xs text-slate-400 font-medium">{date} · {order.items?.length} item{order.items?.length !== 1 ? "s" : ""}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${statusStyle}`}>
                        {statusIcon}
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                    <span className="font-black text-slate-900">৳ {order.total?.toFixed(2)}</span>
                    <FaChevronRight
                        size={12}
                        className={`text-slate-400 transition-transform ${expanded ? "rotate-90" : ""}`}
                    />
                </div>
            </div>

            {expanded && (
                <div className="border-t border-slate-100 px-5 pb-4 pt-3 bg-slate-50/50">
                    <div className="space-y-2 mb-4">
                        {order.items?.map((item, i) => (
                            <div key={i} className="flex items-center justify-between text-sm text-slate-700">
                                <span className="font-medium truncate max-w-[200px]">
                                    {item.medicineName} × {item.quantity}
                                </span>
                                <span className="font-bold shrink-0 ml-2">
                                    ৳ {(item.price * item.quantity).toFixed(2)}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-slate-200 pt-3 grid grid-cols-2 gap-3 text-xs text-slate-500 font-semibold">
                        <div>
                            <span className="block text-slate-400 uppercase tracking-wider text-[10px] mb-0.5">Delivery To</span>
                            <span className="text-slate-700">{order.shippingInfo?.name}</span>
                            <span className="block">{order.shippingInfo?.address}, {order.shippingInfo?.city}</span>
                            <span className="block">{order.shippingInfo?.phone}</span>
                        </div>
                        <div>
                            <span className="block text-slate-400 uppercase tracking-wider text-[10px] mb-0.5">Payment</span>
                            <span className="text-slate-700">Cash on Delivery</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function UserProfilePage() {
    const router = useRouter();
    const session = authClient.useSession();
    const user = session?.data?.user;

    const { data: ordersData, isLoading: ordersLoading } = useQuery({
        queryKey: ["user-orders", user?.id],
        queryFn: async () => {
            const { data } = await axios.get(`${API}/orders/user/${user.id}`, {
                params: { limit: 20 }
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

    if (!user) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-center px-4">
                <div className="text-6xl mb-4">🔒</div>
                <h1 className="text-3xl font-black text-slate-800">Please Sign In</h1>
                <p className="mt-2 text-slate-500">You need to be logged in to view your profile.</p>
                <button
                    onClick={() => router.push("/auth/login")}
                    className="mt-6 rounded-2xl bg-[#16B7A8] px-8 py-3 font-bold text-white shadow-md hover:opacity-90 transition"
                >
                    Login
                </button>
            </div>
        );
    }

    const orders = ordersData?.orders || [];
    const totalOrders = ordersData?.totalItems || 0;
    const deliveredCount = orders.filter(o => o.status === "delivered").length;
    const pendingCount = orders.filter(o => o.status === "pending").length;

    const joinDate = user.createdAt
        ? new Date(user.createdAt).toLocaleDateString([], { year: "numeric", month: "long" })
        : "Member";

    return (
        <main className="min-h-screen bg-slate-50 py-16 px-4 md:px-8">
            <div className="mx-auto max-w-5xl">
                {/* Profile Card */}
                <div className="mb-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
                    <div className="h-28 bg-gradient-to-r from-[#16B7A8] to-[#0F4C81]" />
                    <div className="px-8 pb-8">
                        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 -mt-12 mb-6">
                            <div className="relative h-24 w-24 rounded-2xl border-4 border-white shadow-lg overflow-hidden bg-slate-100">
                                {user.image ? (
                                    <Image src={user.image} alt={user.name} fill className="object-cover" />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#16B7A8] to-[#0F4C81]">
                                        <FaUser className="text-white" size={36} />
                                    </div>
                                )}
                            </div>
                            <button
                                onClick={handleSignOut}
                                className="flex items-center gap-2 rounded-2xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:border-red-300 hover:text-red-500 transition"
                            >
                                <FaSignOutAlt size={13} />
                                Sign Out
                            </button>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                            <div>
                                <h1 className="text-3xl font-black text-slate-900">{user.name}</h1>
                                <div className="mt-1.5 flex items-center gap-2 text-slate-500">
                                    <FaEnvelope size={13} />
                                    <span className="text-sm font-medium">{user.email}</span>
                                </div>
                                <div className="mt-3 flex items-center gap-2">
                                    <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-[#16B7A8] capitalize">
                                        {user.role || "User"}
                                    </span>
                                    <span className="text-xs text-slate-400 font-medium">
                                        Joined {joinDate}
                                    </span>
                                </div>
                            </div>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-3 gap-4 shrink-0">
                                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center">
                                    <p className="text-2xl font-black text-slate-900">{totalOrders}</p>
                                    <p className="text-xs text-slate-500 font-semibold mt-0.5">Total Orders</p>
                                </div>
                                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center">
                                    <p className="text-2xl font-black text-emerald-600">{deliveredCount}</p>
                                    <p className="text-xs text-slate-500 font-semibold mt-0.5">Delivered</p>
                                </div>
                                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center">
                                    <p className="text-2xl font-black text-blue-600">{pendingCount}</p>
                                    <p className="text-xs text-slate-500 font-semibold mt-0.5">Pending</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Orders Section */}
                <div>
                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-2xl font-black text-slate-900">My Orders</h2>
                        <Link
                            href="/all-medicines"
                            className="text-sm font-bold text-[#16B7A8] hover:underline"
                        >
                            Browse Medicines →
                        </Link>
                    </div>

                    {ordersLoading ? (
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <Skeleton key={i} className="h-[72px] w-full rounded-2xl" />
                            ))}
                        </div>
                    ) : orders.length === 0 ? (
                        <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-white py-20 text-center">
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                                <FaBoxOpen className="text-slate-400" size={28} />
                            </div>
                            <h3 className="text-xl font-black text-slate-700">No Orders Yet</h3>
                            <p className="mt-1 text-sm text-slate-400">Your order history will appear here.</p>
                            <Link
                                href="/all-medicines"
                                className="mt-5 rounded-2xl bg-[#16B7A8] px-6 py-2.5 text-sm font-bold text-white shadow-md hover:opacity-90 transition"
                            >
                                Shop Now
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {orders.map((order) => (
                                <OrderCard key={order._id} order={order} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
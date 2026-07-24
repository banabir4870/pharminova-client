"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import {
    FaShoppingCart,
    FaPlus,
    FaMinus,
    FaTrash,
    FaArrowLeft,
    FaLock,
    FaTruck,
    FaShieldAlt,
    FaTag,
    FaSpinner,
    FaCheckCircle,
    FaTimes,
} from "react-icons/fa";
import { Skeleton } from "@heroui/react";

const API = process.env.NEXT_PUBLIC_API_URL;

// ─── Checkout Modal ───────────────────────────────────────────────────────────
function CheckoutModal({ cart, userId, onClose, onSuccess }) {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        address: "",
        city: "",
        note: "",
    });
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.phone || !form.address || !form.city) {
            toast.error("Please fill in all required fields.");
            return;
        }
        setSubmitting(true);
        try {
            const orderItems = cart.items.map((item) => ({
                medicineId: item.medicineId,
                medicineName: item.medicine?.name || "Unknown",
                medicineImage: item.medicine?.image || "",
                quantity: item.quantity,
                price: item.price,
            }));

            await axios.post(`${API}/orders`, {
                userId,
                items: orderItems,
                shippingInfo: form,
                subtotal: cart.subtotal,
                total: cart.total,
            });

            // Clear cart after order
            await axios.delete(`${API}/cart/clear/${userId}`);

            toast.success("🎉 Order placed successfully!");
            onSuccess();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to place order.");
        } finally {
            setSubmitting(false);
        }
    };

    const inputClass =
        "w-full h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-[#16B7A8] focus:ring-2 focus:ring-[#16B7A8]/20 transition";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="relative w-full max-w-lg rounded-3xl bg-white shadow-2xl overflow-y-auto max-h-[90vh]">
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 transition"
                >
                    <FaTimes size={14} />
                </button>

                <div className="p-7">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#16B7A8]/10">
                            <FaLock className="text-[#16B7A8]" size={16} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-slate-900">Checkout</h2>
                            <p className="text-sm text-slate-500">Complete your order</p>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="mb-6 rounded-2xl border border-slate-100 bg-slate-50 p-4 space-y-2">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                            Order Summary ({cart.items.length} items)
                        </h3>
                        {cart.items.map((item) => (
                            <div key={item._id} className="flex justify-between text-sm text-slate-700">
                                <span className="font-medium truncate max-w-[200px]">
                                    {item.medicine?.name || "Item"} × {item.quantity}
                                </span>
                                <span className="font-bold shrink-0 ml-2">
                                    ৳ {(item.price * item.quantity).toFixed(2)}
                                </span>
                            </div>
                        ))}
                        <div className="border-t border-slate-200 pt-2 mt-2 flex justify-between font-black text-slate-900">
                            <span>Total</span>
                            <span>৳ {cart.total?.toFixed(2)}</span>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                                    Full Name <span className="text-rose-500">*</span>
                                </label>
                                <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Rahim Uddin" required className={inputClass} />
                            </div>
                            <div className="col-span-2">
                                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                                    Phone Number <span className="text-rose-500">*</span>
                                </label>
                                <input name="phone" value={form.phone} onChange={handleChange} placeholder="e.g. 01XXXXXXXXX" required className={inputClass} />
                            </div>
                            <div className="col-span-2">
                                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                                    Delivery Address <span className="text-rose-500">*</span>
                                </label>
                                <input name="address" value={form.address} onChange={handleChange} placeholder="House, Road, Area" required className={inputClass} />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                                    City <span className="text-rose-500">*</span>
                                </label>
                                <input name="city" value={form.city} onChange={handleChange} placeholder="e.g. Dhaka" required className={inputClass} />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Order Note</label>
                                <input name="note" value={form.note} onChange={handleChange} placeholder="Optional" className={inputClass} />
                            </div>
                        </div>

                        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-700">
                            <FaShieldAlt size={12} />
                            Cash on Delivery · Your order is 100% safe
                        </div>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="flex w-full items-center justify-center gap-2 h-12 rounded-2xl bg-gradient-to-r from-[#16B7A8] to-[#0F4C81] text-white font-bold shadow-lg hover:opacity-95 transition disabled:opacity-60"
                        >
                            {submitting ? <FaSpinner className="animate-spin" size={16} /> : <FaCheckCircle size={16} />}
                            {submitting ? "Placing Order..." : `Place Order · ৳ ${cart.total?.toFixed(2)}`}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

// ─── Main Cart Page ───────────────────────────────────────────────────────────
export default function MyCartPage() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const session = authClient.useSession();
    const user = session?.data?.user;
    const userId = user?.id || "guest";

    const [checkoutOpen, setCheckoutOpen] = useState(false);
    const [orderDone, setOrderDone] = useState(false);

    const { data: cart, isLoading } = useQuery({
        queryKey: ["cart", userId],
        queryFn: async () => {
            const { data } = await axios.get(`${API}/cart/${userId}`);
            return data;
        },
        enabled: !!userId && userId !== "guest",
    });

    // Update quantity
    const updateQtyMutation = useMutation({
        mutationFn: async ({ cartItemId, quantity }) => {
            await axios.patch(`${API}/cart/${cartItemId}`, { quantity });
        },
        onSuccess: () => queryClient.invalidateQueries(["cart", userId]),
        onError: () => toast.error("Failed to update quantity."),
    });

    // Remove item
    const removeItemMutation = useMutation({
        mutationFn: async (cartItemId) => {
            await axios.delete(`${API}/cart/${cartItemId}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["cart", userId]);
            toast.success("Item removed from cart.");
        },
        onError: () => toast.error("Failed to remove item."),
    });

    // Clear cart
    const clearCartMutation = useMutation({
        mutationFn: async () => {
            await axios.delete(`${API}/cart/clear/${userId}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["cart", userId]);
            toast.success("Cart cleared.");
        },
        onError: () => toast.error("Failed to clear cart."),
    });

    const handleQtyChange = (cartItemId, currentQty, delta) => {
        const newQty = currentQty + delta;
        if (newQty < 1) return;
        updateQtyMutation.mutate({ cartItemId, quantity: newQty });
    };

    const handleOrderSuccess = () => {
        queryClient.invalidateQueries(["cart", userId]);
        setCheckoutOpen(false);
        setOrderDone(true);
    };

    // ── Loading Session only
    if (session.isPending) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-[#16B7A8] border-t-transparent" />
            </div>
        );
    }

    // ── Not logged in
    if (!user) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-center px-4">
                <div className="text-6xl mb-4">🛒</div>
                <h1 className="text-3xl font-black text-slate-800">Sign In to View Cart</h1>
                <p className="mt-2 text-slate-500">Please log in to access your cart and complete your purchase.</p>
                <button
                    onClick={() => router.push("/auth/login")}
                    className="mt-6 rounded-2xl bg-[#16B7A8] px-8 py-3 font-bold text-white shadow-md hover:opacity-90 transition"
                >
                    Login
                </button>
            </div>
        );
    }

    // ── Order placed success screen
    if (orderDone) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-center px-4">
                <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100">
                    <FaCheckCircle className="text-emerald-500" size={44} />
                </div>
                <h1 className="text-4xl font-black text-slate-900">Order Placed! 🎉</h1>
                <p className="mt-3 text-slate-500 max-w-sm leading-7">
                    Your order has been successfully placed. You will receive your medicines soon.
                </p>
                <div className="mt-8 flex gap-4">
                    <button
                        onClick={() => setOrderDone(false)}
                        className="rounded-2xl border border-slate-200 bg-white px-6 py-3 font-bold text-slate-700 shadow-sm hover:border-[#16B7A8] transition"
                    >
                        Continue Shopping
                    </button>
                    <button
                        onClick={() => router.push("/user/user-profile")}
                        className="rounded-2xl bg-[#16B7A8] px-6 py-3 font-bold text-white shadow-md hover:opacity-90 transition"
                    >
                        My Orders
                    </button>
                </div>
            </div>
        );
    }

    const items = cart?.items || [];
    const subtotal = cart?.subtotal || 0;
    const total = cart?.total || 0;

    // ── Empty cart
    if (!isLoading && items.length === 0) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-center px-4">
                <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-slate-100">
                    <FaShoppingCart className="text-slate-400" size={40} />
                </div>
                <h1 className="text-3xl font-black text-slate-800">Your Cart is Empty</h1>
                <p className="mt-2 text-slate-500">Browse our medicines and add items to your cart.</p>
                <Link
                    href="/all-medicines"
                    className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#16B7A8] px-8 py-3 font-bold text-white shadow-md hover:opacity-90 transition"
                >
                    <FaArrowLeft size={14} />
                    Browse Medicines
                </Link>
            </div>
        );
    }

    return (
        <>
            <main className="min-h-screen bg-slate-50 py-16 px-4 md:px-8">
                <div className="mx-auto max-w-6xl">
                    {/* Header */}
                    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-4xl font-black text-slate-900">My Cart</h1>
                            {!isLoading && (
                                <p className="mt-1 text-slate-500">{items.length} item{items.length !== 1 ? "s" : ""} in your cart</p>
                            )}
                        </div>
                        <div className="flex gap-3">
                            <Link
                                href="/all-medicines"
                                className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:border-[#16B7A8] hover:text-[#16B7A8] transition"
                            >
                                <FaArrowLeft size={12} />
                                Continue Shopping
                            </Link>
                            <button
                                onClick={() => {
                                    if (confirm("Clear all items from your cart?")) clearCartMutation.mutate();
                                }}
                                className="flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100 transition"
                            >
                                <FaTrash size={12} />
                                Clear Cart
                            </button>
                        </div>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-3">
                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-4">
                            {isLoading ? (
                                [1, 2, 3].map((i) => (
                                    <Skeleton key={i} className="h-32 w-full rounded-3xl" />
                                ))
                            ) : (
                                items.map((item) => {
                                    const med = item.medicine;
                                    const lineTotal = (item.price * item.quantity).toFixed(2);
                                    return (
                                        <div
                                            key={item._id}
                                            className="flex gap-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition"
                                        >
                                            {/* Image */}
                                            <Link href={`/medicine/${item.medicineId}`} className="shrink-0">
                                                <div className="relative h-24 w-24 overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
                                                    <Image
                                                        src={med?.image || "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800"}
                                                        alt={med?.name || "Medicine"}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                            </Link>

                                            {/* Info */}
                                            <div className="flex flex-1 flex-col justify-between min-w-0">
                                                <div>
                                                    <Link href={`/medicine/${item.medicineId}`}>
                                                        <h3 className="font-black text-slate-900 hover:text-[#16B7A8] transition truncate">
                                                            {med?.name || "Medicine"}
                                                        </h3>
                                                    </Link>
                                                    <p className="text-xs text-slate-500 mt-0.5 font-medium">
                                                        {med?.brand} · {med?.category}
                                                    </p>
                                                    <div className="mt-2 flex items-center gap-2">
                                                        <span className="text-lg font-black text-[#0F4C81]">৳ {item.price}</span>
                                                        <span className="text-xs text-slate-400 font-semibold">per unit</span>
                                                        {med?.discount > 0 && (
                                                            <span className="rounded-full bg-rose-50 px-2 py-0.5 text-xs font-bold text-rose-500">
                                                                -{med.discount}%
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="mt-3 flex items-center justify-between">
                                                    {/* Quantity */}
                                                    <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
                                                        <button
                                                            onClick={() => handleQtyChange(item._id, item.quantity, -1)}
                                                            disabled={item.quantity <= 1 || updateQtyMutation.isPending}
                                                            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-600 hover:bg-white hover:shadow-sm transition disabled:opacity-40"
                                                        >
                                                            <FaMinus size={10} />
                                                        </button>
                                                        <span className="w-8 text-center text-sm font-black text-slate-800">
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            onClick={() => handleQtyChange(item._id, item.quantity, 1)}
                                                            disabled={updateQtyMutation.isPending}
                                                            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-600 hover:bg-white hover:shadow-sm transition disabled:opacity-40"
                                                        >
                                                            <FaPlus size={10} />
                                                        </button>
                                                    </div>

                                                    {/* Line total + Remove */}
                                                    <div className="flex items-center gap-4">
                                                        <span className="font-black text-slate-900">৳ {lineTotal}</span>
                                                        <button
                                                            onClick={() => removeItemMutation.mutate(item._id)}
                                                            disabled={removeItemMutation.isPending}
                                                            className="flex h-8 w-8 items-center justify-center rounded-xl text-red-400 hover:bg-red-50 hover:text-red-600 transition"
                                                        >
                                                            <FaTrash size={13} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            {isLoading ? (
                                <Skeleton className="h-64 w-full rounded-3xl" />
                            ) : (
                                <div className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
                                    <h2 className="text-xl font-black text-slate-900 mb-6">Order Summary</h2>

                                    <div className="space-y-3 text-sm">
                                        <div className="flex justify-between text-slate-600">
                                            <span>Subtotal ({items.length} items)</span>
                                            <span className="font-bold text-slate-800">৳ {subtotal.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between text-slate-600">
                                            <span className="flex items-center gap-1.5">
                                                <FaTruck size={12} className="text-[#16B7A8]" />
                                                Delivery
                                            </span>
                                            <span className="font-bold text-emerald-600">Free</span>
                                        </div>
                                        <div className="border-t border-slate-100 pt-3 flex justify-between font-black text-slate-900 text-lg">
                                            <span>Total</span>
                                            <span>৳ {total.toFixed(2)}</span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setCheckoutOpen(true)}
                                        className="mt-6 flex w-full items-center justify-center gap-2 h-14 rounded-2xl bg-gradient-to-r from-[#16B7A8] to-[#0F4C81] font-bold text-white shadow-lg hover:opacity-95 hover:-translate-y-0.5 transition duration-300"
                                    >
                                        <FaLock size={13} />
                                        Proceed to Checkout
                                    </button>

                                    {/* Trust */}
                                    <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-5 text-center text-[11px] font-semibold text-slate-500">
                                        <div className="flex flex-col items-center gap-1">
                                            <FaShieldAlt className="text-[#16B7A8]" size={16} />
                                            <span>Secure</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-1">
                                            <FaTruck className="text-[#16B7A8]" size={16} />
                                            <span>Fast Delivery</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-1">
                                            <FaTag className="text-[#16B7A8]" size={16} />
                                            <span>Best Price</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            {checkoutOpen && (
                <CheckoutModal
                    cart={cart}
                    userId={userId}
                    onClose={() => setCheckoutOpen(false)}
                    onSuccess={handleOrderSuccess}
                />
            )}
        </>
    );
}
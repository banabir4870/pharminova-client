"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import {
    FaSearch,
    FaUser,
    FaCapsules,
    FaChevronLeft,
    FaChevronRight,
    FaTrash,
    FaUserMinus,
} from "react-icons/fa";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function ManagePharmacistsPage() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const session = authClient.useSession();
    const currentUser = session.data?.user;

    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const { data, isLoading } = useQuery({
        queryKey: ["admin-pharmacists", search, currentPage],
        queryFn: async () => {
            const params = { role: "pharmacist", page: currentPage, limit: 10 };
            if (search) params.search = search;
            const { data } = await axios.get(`${API}/users`, { params });
            return data;
        },
        enabled: !!currentUser && currentUser.role === "admin",
    });

    // Fetch pharmacist medicine stats
    const { data: medicineData } = useQuery({
        queryKey: ["pharmacist-medicine-counts"],
        queryFn: async () => {
            const { data } = await axios.get(`${API}/medicines`, {
                params: { status: "all", limit: 500 }
            });
            // Group by sellerId
            const counts = {};
            (data.medicines || []).forEach((m) => {
                if (!counts[m.sellerId]) {
                    counts[m.sellerId] = { total: 0, approved: 0, pending: 0, rejected: 0 };
                }
                counts[m.sellerId].total++;
                counts[m.sellerId][m.status] = (counts[m.sellerId][m.status] || 0) + 1;
            });
            return counts;
        },
        enabled: !!currentUser && currentUser.role === "admin",
    });

    const demoteMutation = useMutation({
        mutationFn: async (id) => {
            const { data } = await axios.patch(`${API}/users/${id}/role`, { role: "user" });
            return data;
        },
        onSuccess: () => {
            toast.success("Pharmacist demoted to user.");
            queryClient.invalidateQueries(["admin-pharmacists"]);
            queryClient.invalidateQueries(["admin-users"]);
        },
        onError: (err) => toast.error(err.response?.data?.message || "Failed to update role."),
    });

    const deleteMutation = useMutation({
        mutationFn: async (id) => {
            const { data } = await axios.delete(`${API}/users/${id}`);
            return data;
        },
        onSuccess: () => {
            toast.success("Pharmacist deleted.");
            queryClient.invalidateQueries(["admin-pharmacists"]);
        },
        onError: (err) => toast.error(err.response?.data?.message || "Failed to delete user."),
    });

    if (session.isPending) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-[#16B7A8] border-t-transparent" />
            </div>
        );
    }

    if (!currentUser || currentUser.role !== "admin") {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-center">
                <div className="text-6xl mb-4">🚫</div>
                <h1 className="text-3xl font-black text-slate-800">Access Denied</h1>
                <p className="mt-2 text-slate-600">Only system administrators can access this dashboard.</p>
                <Button className="mt-6 bg-[#16B7A8] text-white font-semibold" onClick={() => router.push("/")}>
                    Go Home
                </Button>
            </div>
        );
    }

    const pharmacists = data?.users || [];
    const totalPages = data?.totalPages || 1;
    const totalItems = data?.totalItems || 0;

    return (
        <main className="min-h-screen bg-slate-50 py-16 px-4 md:px-8">
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-10">
                    <h1 className="text-4xl font-black text-slate-900">Manage Pharmacists</h1>
                    <p className="mt-2 text-slate-500">
                        View all registered pharmacists, their listings, and manage their access.
                    </p>
                </div>

                {/* Search */}
                <div className="mb-6 flex items-center justify-between gap-4">
                    <div className="relative w-full max-w-sm">
                        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
                        <input
                            value={search}
                            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                            placeholder="Search pharmacist by name or email..."
                            className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-[#16B7A8] focus:ring-2 focus:ring-[#16B7A8]/20 transition"
                        />
                    </div>
                    <span className="text-sm font-semibold text-slate-500 shrink-0">
                        {totalItems} pharmacist{totalItems !== 1 ? "s" : ""}
                    </span>
                </div>

                {isLoading ? (
                    <div className="flex min-h-[400px] items-center justify-center rounded-[32px] border border-slate-200 bg-white shadow-md">
                        <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-[#16B7A8] border-t-transparent" />
                    </div>
                ) : pharmacists.length > 0 ? (
                    <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-xl">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-200 bg-slate-50/75 text-sm font-semibold text-slate-600">
                                        <th className="py-5 px-6">Pharmacist</th>
                                        <th className="py-5 px-6">Email</th>
                                        <th className="py-5 px-6 text-center">Total Listings</th>
                                        <th className="py-5 px-6 text-center">Approved</th>
                                        <th className="py-5 px-6 text-center">Pending</th>
                                        <th className="py-5 px-6">Joined</th>
                                        <th className="py-5 px-6 text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-[15px]">
                                    {pharmacists.map((p) => {
                                        const medStats = medicineData?.[p._id || p.id] || {};
                                        const joinDate = p.createdAt
                                            ? new Date(p.createdAt).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })
                                            : "—";

                                        return (
                                            <tr key={p._id} className="hover:bg-slate-50/50 transition">
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center gap-3">
                                                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-slate-100 border border-slate-200">
                                                            {p.image ? (
                                                                <Image src={p.image} alt={p.name} fill className="object-cover" />
                                                            ) : (
                                                                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-400 to-purple-600">
                                                                    <FaCapsules className="text-white" size={14} />
                                                                </div>
                                                            )}
                                                        </div>
                                                        <p className="font-bold text-slate-800">{p.name}</p>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-slate-600 font-medium text-sm">{p.email}</td>
                                                <td className="py-4 px-6 text-center">
                                                    <span className="font-black text-slate-800">{medStats.total || 0}</span>
                                                </td>
                                                <td className="py-4 px-6 text-center">
                                                    <span className="inline-flex items-center justify-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                                                        {medStats.approved || 0}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-6 text-center">
                                                    <span className="inline-flex items-center justify-center rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                                                        {medStats.pending || 0}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-6 text-sm text-slate-500 font-medium">{joinDate}</td>
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center justify-center gap-2">
                                                        <Button
                                                            size="sm"
                                                            className="bg-amber-50 text-amber-700 hover:bg-amber-100 rounded-lg font-bold px-3"
                                                            startContent={<FaUserMinus size={11} />}
                                                            onClick={() => {
                                                                if (confirm("Demote this pharmacist to regular user?")) {
                                                                    demoteMutation.mutate(p._id || p.id);
                                                                }
                                                            }}
                                                            isLoading={demoteMutation.isPending}
                                                        >
                                                            Demote
                                                        </Button>
                                                        <Button
                                                            isIconOnly
                                                            size="sm"
                                                            className="text-red-600 bg-red-50 hover:bg-red-100 rounded-lg"
                                                            onClick={() => {
                                                                if (confirm("Delete this pharmacist account? This cannot be undone.")) {
                                                                    deleteMutation.mutate(p._id || p.id);
                                                                }
                                                            }}
                                                            isLoading={deleteMutation.isPending}
                                                        >
                                                            <FaTrash size={12} />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {totalPages > 1 && (
                            <div className="border-t border-slate-200 px-6 py-4 flex items-center justify-between bg-slate-50/50">
                                <span className="text-sm font-semibold text-slate-500">
                                    Page {currentPage} of {totalPages}
                                </span>
                                <div className="flex gap-2">
                                    <Button size="sm" variant="bordered" className="border-slate-300" isDisabled={currentPage === 1} onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))} startContent={<FaChevronLeft />}>Prev</Button>
                                    <Button size="sm" variant="bordered" className="border-slate-300" isDisabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))} endContent={<FaChevronRight />}>Next</Button>
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center rounded-[32px] border-2 border-dashed border-slate-300 bg-white py-24 text-center">
                        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-purple-50">
                            <FaCapsules className="text-purple-400" size={32} />
                        </div>
                        <h3 className="text-2xl font-black text-slate-800">No Pharmacists Found</h3>
                        <p className="mt-2 text-slate-500 max-w-sm leading-7">
                            No pharmacists registered yet. Promote users from the Manage Users page.
                        </p>
                    </div>
                )}
            </div>
        </main>
    );
}
"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@heroui/react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { toast } from 'sonner';
import { FaCheck, FaTimes, FaTrash, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { authClient } from '@/lib/auth-client';
import Image from 'next/image';

export default function ManageMedicinesPage() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const session = authClient.useSession();
    const user = session.data?.user;

    const [activeTab, setActiveTab] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);

    const { data, isLoading } = useQuery({
        queryKey: ["admin-medicines", activeTab, currentPage],
        queryFn: async () => {
            const params = {
                status: activeTab === "all" ? "all" : activeTab,
                page: currentPage,
                limit: 10
            };
            const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/medicines`, { params });
            return response.data;
        },
        enabled: !!user && user.role === 'admin'
    });

    const statusMutation = useMutation({
        mutationFn: async ({ id, status }) => {
            const response = await axios.patch(`${process.env.NEXT_PUBLIC_API_URL}/medicines/${id}/status`, { status });
            return response.data;
        },
        onSuccess: (data, variables) => {
            toast.success(`Medicine status updated to ${variables.status}.`);
            queryClient.invalidateQueries(["admin-medicines"]);
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || "Failed to update status.");
        }
    });

    const deleteMutation = useMutation({
        mutationFn: async (id) => {
            const response = await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/medicines/${id}`);
            return response.data;
        },
        onSuccess: (data) => {
            toast.success(data.message || "Medicine deleted successfully.");
            queryClient.invalidateQueries(["admin-medicines"]);
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || "Failed to delete medicine.");
        }
    });

    const handleStatusChange = (id, status) => {
        statusMutation.mutate({ id, status });
    };

    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this medicine listing? This action cannot be undone.")) {
            deleteMutation.mutate(id);
        }
    };

    if (session.isPending) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-[#16B7A8] border-t-transparent"></div>
            </div>
        );
    }

    if (!user || user.role !== 'admin') {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-center">
                <div className="text-6xl mb-4">🚫</div>
                <h1 className="text-3xl font-black text-slate-800">Access Denied</h1>
                <p className="mt-2 text-slate-600">Only system administrators can access this dashboard.</p>
                <Button className="mt-6 bg-[#16B7A8] text-white font-semibold" onClick={() => router.push('/')}>Go Home</Button>
            </div>
        );
    }

    const medicines = data?.medicines || [];
    const totalPages = data?.totalPages || 1;

    const tabs = [
        { key: "all", label: "All Medicines" },
        { key: "pending", label: "Pending Approval" },
        { key: "approved", label: "Approved" },
        { key: "rejected", label: "Rejected" }
    ];

    return (
        <main className="min-h-screen bg-slate-50 py-16 px-4 md:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="mb-10">
                    <h1 className="text-4xl font-black text-slate-900">Manage Medicines</h1>
                    <p className="mt-2 text-slate-500">Review pharmacist additions, approve pending items, or delete listings.</p>
                </div>

                <div className="mb-8 border-b border-slate-200">
                    <div className="flex gap-6 overflow-x-auto">
                        {tabs.map((tab) => (
                            <button
                                key={tab.key}
                                className={`pb-4 text-base font-semibold border-b-2 transition shrink-0 ${
                                    activeTab === tab.key
                                        ? "border-[#16B7A8] text-[#16B7A8]"
                                        : "border-transparent text-slate-500 hover:text-slate-700"
                                }`}
                                onClick={() => {
                                    setActiveTab(tab.key);
                                    setCurrentPage(1);
                                }}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {isLoading ? (
                    <div className="flex min-h-[400px] items-center justify-center rounded-[32px] border border-slate-200 bg-white shadow-md">
                        <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-[#16B7A8] border-t-transparent"></div>
                    </div>
                ) : medicines.length > 0 ? (
                    <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-xl">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-200 bg-slate-50/75 text-sm font-semibold text-slate-600">
                                        <th className="py-5 px-6">Medicine</th>
                                        <th className="py-5 px-6">Category</th>
                                        <th className="py-5 px-6">Price</th>
                                        <th className="py-5 px-6">Stock</th>
                                        <th className="py-5 px-6">Seller</th>
                                        <th className="py-5 px-6">Status</th>
                                        <th className="py-5 px-6 text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-[15px]">
                                    {medicines.map((med) => (
                                        <tr key={med._id} className="hover:bg-slate-50/50 transition">
                                            <td className="py-4 px-6 flex items-center gap-4">
                                                <div className="relative h-12 w-12 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                                                    <Image
                                                        src={med.image || "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800"}
                                                        alt={med.name}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-slate-800">{med.name}</h3>
                                                    <span className="text-xs text-slate-500 block mt-0.5">{med.brand} • {med.company}</span>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6 font-semibold text-slate-700">{med.category}</td>
                                            <td className="py-4 px-6 font-semibold text-slate-800">{med.price} BDT</td>
                                            <td className="py-4 px-6 text-slate-500 font-semibold">{med.stock} units</td>
                                            <td className="py-4 px-6">
                                                <span className="text-slate-800 font-semibold">{med.sellerName}</span>
                                                <span className="text-xs text-slate-400 block mt-0.5">ID: {med.sellerId}</span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                                                    med.status === 'approved' ? 'bg-emerald-50 text-emerald-700' : med.status === 'pending' ? 'bg-blue-50 text-blue-700' : 'bg-rose-50 text-rose-700'
                                                }`}>
                                                    {med.status.charAt(0).toUpperCase() + med.status.slice(1)}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6 text-center">
                                                <div className="flex items-center justify-center gap-2">
                                                    {med.status === 'pending' && (
                                                        <>
                                                            <Button
                                                                size="sm"
                                                                className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg min-w-0 px-3 font-bold"
                                                                onClick={() => handleStatusChange(med._id, "approved")}
                                                                startContent={<FaCheck />}
                                                            >
                                                                Approve
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                className="bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg min-w-0 px-3 font-bold"
                                                                onClick={() => handleStatusChange(med._id, "rejected")}
                                                                startContent={<FaTimes />}
                                                            >
                                                                Reject
                                                            </Button>
                                                        </>
                                                    )}
                                                    {med.status !== 'pending' && (
                                                        <span className="text-xs text-slate-400 font-medium px-2">Decision Made</span>
                                                    )}
                                                    <Button
                                                        isIconOnly
                                                        size="sm"
                                                        className="text-red-600 bg-red-50 hover:bg-red-100 rounded-lg"
                                                        onClick={() => handleDelete(med._id)}
                                                    >
                                                        <FaTrash />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {totalPages > 1 && (
                            <div className="border-t border-slate-200 px-6 py-4 flex items-center justify-between bg-slate-50/50">
                                <span className="text-sm font-semibold text-slate-500">Page {currentPage} of {totalPages}</span>
                                <div className="flex gap-2">
                                    <Button
                                        size="sm"
                                        variant="bordered"
                                        className="border-slate-300"
                                        isDisabled={currentPage === 1}
                                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                        startContent={<FaChevronLeft />}
                                    >
                                        Prev
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="bordered"
                                        className="border-slate-300"
                                        isDisabled={currentPage === totalPages}
                                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                        endContent={<FaChevronRight />}
                                    >
                                        Next
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center rounded-[32px] border-2 border-dashed border-slate-300 bg-white py-24 shadow-md">
                        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-cyan-50">
                            <span className="text-4xl">💊</span>
                        </div>
                        <h3 className="text-2xl font-black text-slate-800">No Medicines Found</h3>
                        <p className="mt-2 text-slate-500 max-w-sm text-center leading-7">There are no medicine listings found matching this status filter.</p>
                    </div>
                )}
            </div>
        </main>
    );
}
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
    FaUserShield,
    FaUser,
    FaCapsules,
    FaTrash,
    FaChevronLeft,
    FaChevronRight,
} from "react-icons/fa";

const API = process.env.NEXT_PUBLIC_API_URL;

const ROLE_STYLES = {
    admin: "bg-rose-50 text-rose-700",
    pharmacist: "bg-purple-50 text-purple-700",
    user: "bg-slate-100 text-slate-600",
};

const ROLE_ICONS = {
    admin: <FaUserShield size={11} />,
    pharmacist: <FaCapsules size={11} />,
    user: <FaUser size={11} />,
};

export default function ManageUsersPage() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const session = authClient.useSession();
    const currentUser = session.data?.user;

    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);

    const { data, isLoading } = useQuery({
        queryKey: ["admin-users", search, roleFilter, currentPage],
        queryFn: async () => {
            const params = { page: currentPage, limit: 10 };
            if (search) params.search = search;
            if (roleFilter !== "all") params.role = roleFilter;
            const { data } = await axios.get(`${API}/users`, { params });
            return data;
        },
        enabled: !!currentUser && currentUser.role === "admin",
    });

    const roleMutation = useMutation({
        mutationFn: async ({ id, role }) => {
            const { data } = await axios.patch(`${API}/users/${id}/role`, { role });
            return data;
        },
        onSuccess: (_, { role }) => {
            toast.success(`Role updated to ${role}.`);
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
            toast.success("User deleted successfully.");
            queryClient.invalidateQueries(["admin-users"]);
        },
        onError: (err) => toast.error(err.response?.data?.message || "Failed to delete user."),
    });

    const handleRoleChange = (id, role) => roleMutation.mutate({ id, role });
    const handleDelete = (id) => {
        if (id === currentUser?.id) {
            toast.error("You cannot delete your own account.");
            return;
        }
        if (confirm("Delete this user? This action cannot be undone.")) {
            deleteMutation.mutate(id);
        }
    };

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

    const users = data?.users || [];
    const totalPages = data?.totalPages || 1;
    const totalItems = data?.totalItems || 0;

    const roleTabs = [
        { key: "all", label: "All Users" },
        { key: "user", label: "Customers" },
        { key: "pharmacist", label: "Pharmacists" },
        { key: "admin", label: "Admins" },
    ];

    return (
        <main className="min-h-screen bg-slate-50 py-16 px-4 md:px-8">
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-10">
                    <h1 className="text-4xl font-black text-slate-900">Manage Users</h1>
                    <p className="mt-2 text-slate-500">
                        View all registered users, manage roles, and control access.
                    </p>
                </div>

                {/* Filters */}
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    {/* Role Tabs */}
                    <div className="flex gap-2 overflow-x-auto pb-1">
                        {roleTabs.map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => { setRoleFilter(tab.key); setCurrentPage(1); }}
                                className={`shrink-0 rounded-xl px-4 py-2 text-sm font-bold transition ${roleFilter === tab.key
                                    ? "bg-[#16B7A8] text-white shadow-md"
                                    : "bg-white border border-slate-200 text-slate-600 hover:border-[#16B7A8] hover:text-[#16B7A8]"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Search */}
                    <div className="relative min-w-0 w-full sm:w-72">
                        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
                        <input
                            value={search}
                            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                            placeholder="Search by name or email..."
                            className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-[#16B7A8] focus:ring-2 focus:ring-[#16B7A8]/20 transition"
                        />
                    </div>
                </div>

                {/* Table */}
                {isLoading ? (
                    <div className="flex min-h-[400px] items-center justify-center rounded-[32px] border border-slate-200 bg-white shadow-md">
                        <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-[#16B7A8] border-t-transparent" />
                    </div>
                ) : users.length > 0 ? (
                    <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-xl">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-200 bg-slate-50/75 text-sm font-semibold text-slate-600">
                                        <th className="py-5 px-6">User</th>
                                        <th className="py-5 px-6">Email</th>
                                        <th className="py-5 px-6">Current Role</th>
                                        <th className="py-5 px-6">Joined</th>
                                        <th className="py-5 px-6 text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-[15px]">
                                    {users.map((u) => {
                                        const isCurrentUser = u._id === currentUser.id || u.id === currentUser.id;
                                        const joinDate = u.createdAt
                                            ? new Date(u.createdAt).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })
                                            : "—";
                                        const roleStyle = ROLE_STYLES[u.role] || ROLE_STYLES.user;
                                        const roleIcon = ROLE_ICONS[u.role] || ROLE_ICONS.user;

                                        return (
                                            <tr key={u._id} className="hover:bg-slate-50/50 transition">
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center gap-3">
                                                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-slate-100 border border-slate-200">
                                                            {u.image ? (
                                                                <Image src={u.image} alt={u.name} fill className="object-cover" />
                                                            ) : (
                                                                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#16B7A8] to-[#0F4C81]">
                                                                    <FaUser className="text-white" size={14} />
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-slate-800">
                                                                {u.name}
                                                                {isCurrentUser && (
                                                                    <span className="ml-2 text-[10px] rounded-full bg-cyan-50 text-[#16B7A8] px-2 py-0.5 font-bold">You</span>
                                                                )}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-slate-600 font-medium text-sm">{u.email}</td>
                                                <td className="py-4 px-6">
                                                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${roleStyle}`}>
                                                        {roleIcon}
                                                        {(u.role || "user").charAt(0).toUpperCase() + (u.role || "user").slice(1)}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-6 text-sm text-slate-500 font-medium">{joinDate}</td>
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center justify-center gap-2">
                                                        {!isCurrentUser && (
                                                            <>
                                                                {u.role !== "pharmacist" && (
                                                                    <Button
                                                                        size="sm"
                                                                        className="bg-purple-50 text-purple-700 hover:bg-purple-100 rounded-lg font-bold px-3"
                                                                        onClick={() => handleRoleChange(u._id || u.id, "pharmacist")}
                                                                        isLoading={roleMutation.isPending}
                                                                    >
                                                                        Make Pharmacist
                                                                    </Button>
                                                                )}
                                                                {u.role === "pharmacist" && (
                                                                    <Button
                                                                        size="sm"
                                                                        className="bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-lg font-bold px-3"
                                                                        onClick={() => handleRoleChange(u._id || u.id, "user")}
                                                                        isLoading={roleMutation.isPending}
                                                                    >
                                                                        Demote to User
                                                                    </Button>
                                                                )}
                                                                {u.role !== "admin" && (
                                                                    <Button
                                                                        size="sm"
                                                                        className="bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg font-bold px-3"
                                                                        onClick={() => handleRoleChange(u._id || u.id, "admin")}
                                                                        isLoading={roleMutation.isPending}
                                                                    >
                                                                        Make Admin
                                                                    </Button>
                                                                )}
                                                                <Button
                                                                    isIconOnly
                                                                    size="sm"
                                                                    className="text-red-600 bg-red-50 hover:bg-red-100 rounded-lg"
                                                                    onClick={() => handleDelete(u._id || u.id)}
                                                                    isLoading={deleteMutation.isPending}
                                                                >
                                                                    <FaTrash size={12} />
                                                                </Button>
                                                            </>
                                                        )}
                                                        {isCurrentUser && (
                                                            <span className="text-xs text-slate-400 font-semibold px-2">Current Admin</span>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="border-t border-slate-200 px-6 py-4 flex items-center justify-between bg-slate-50/50">
                            <span className="text-sm font-semibold text-slate-500">
                                {totalItems} user{totalItems !== 1 ? "s" : ""} · Page {currentPage} of {totalPages}
                            </span>
                            <div className="flex gap-2">
                                <Button
                                    size="sm"
                                    variant="bordered"
                                    className="border-slate-300"
                                    isDisabled={currentPage === 1}
                                    onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                                    startContent={<FaChevronLeft />}
                                >
                                    Prev
                                </Button>
                                <Button
                                    size="sm"
                                    variant="bordered"
                                    className="border-slate-300"
                                    isDisabled={currentPage === totalPages}
                                    onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                                    endContent={<FaChevronRight />}
                                >
                                    Next
                                </Button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center rounded-[32px] border-2 border-dashed border-slate-300 bg-white py-24">
                        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-cyan-50">
                            <FaUser className="text-[#16B7A8]" size={32} />
                        </div>
                        <h3 className="text-2xl font-black text-slate-800">No Users Found</h3>
                        <p className="mt-2 text-slate-500 text-center max-w-sm leading-7">No users matching your current filters.</p>
                    </div>
                )}
            </div>
        </main>
    );
}
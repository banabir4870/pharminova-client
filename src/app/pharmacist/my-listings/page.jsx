"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Checkbox } from '@heroui/react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { toast } from 'sonner';
import { FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa';
import { authClient } from '@/lib/auth-client';
import Image from 'next/image';
import TableSkeleton from '@/components/skeletons/TableSkeleton';

const categories = [
    "Pain Relief",
    "Antibiotics",
    "Vitamins",
    "Diabetes",
    "Heart Care",
    "Baby Care",
    "Skin Care",
    "Women's Health",
    "Men's Health",
    "Digestive Health",
    "Cold & Flu",
    "Eye Care"
];

const inputClass = "w-full h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-[#16B7A8] focus:ring-2 focus:ring-[#16B7A8]/20 hover:border-slate-300";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

export default function MyListingsPage() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const session = authClient.useSession();
    const user = session.data?.user;

    const [isEditOpen, setIsEditOpen] = useState(false);
    const [editFormData, setEditFormData] = useState({
        _id: "",
        name: "",
        genericName: "",
        brand: "",
        category: "",
        company: "",
        description: "",
        price: "",
        discount: "0",
        stock: "",
        image: "",
        prescriptionRequired: false
    });

    // Fetch own listings
    const { data, isLoading } = useQuery({
        queryKey: ["my-medicines", user?.id],
        queryFn: async () => {
            const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/medicines`, {
                params: { sellerId: user?.id, status: "all", limit: 100 }
            });
            return response.data;
        },
        enabled: !!user?.id
    });

    // Delete medicine mutation
    const deleteMutation = useMutation({
        mutationFn: async (medicineId) => {
            const response = await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/medicines/${medicineId}`);
            return response.data;
        },
        onSuccess: (data) => {
            toast.success(data.message || "Medicine deleted successfully.");
            queryClient.invalidateQueries(["my-medicines"]);
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || "Failed to delete medicine.");
        }
    });

    // Update medicine mutation
    const updateMutation = useMutation({
        mutationFn: async ({ id, updatedData }) => {
            const response = await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/medicines/${id}`, updatedData);
            return response.data;
        },
        onSuccess: (data) => {
            toast.success(data.message || "Medicine updated successfully.");
            setIsEditOpen(false);
            queryClient.invalidateQueries(["my-medicines"]);
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || "Failed to update medicine.");
        }
    });

    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this medicine listing?")) {
            deleteMutation.mutate(id);
        }
    };

    const openEditModal = (medicine) => {
        setEditFormData({
            _id: medicine._id,
            name: medicine.name || "",
            genericName: medicine.genericName || "",
            brand: medicine.brand || "",
            category: medicine.category || "",
            company: medicine.company || "",
            description: medicine.description || "",
            price: medicine.price ? medicine.price.toString() : "",
            discount: medicine.discount !== undefined ? medicine.discount.toString() : "0",
            stock: medicine.stock !== undefined ? medicine.stock.toString() : "",
            image: medicine.image || "",
            prescriptionRequired: !!medicine.prescriptionRequired
        });
        setIsEditOpen(true);
    };

    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setEditFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleEditSubmit = (e) => {
        e.preventDefault();
        if (!editFormData.name || !editFormData.price || editFormData.stock === "") {
            toast.error("Please fill in all required fields.");
            return;
        }
        const { _id, ...updatedData } = editFormData;
        updateMutation.mutate({ id: _id, updatedData });
    };

    if (session.isPending) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-[#16B7A8] border-t-transparent"></div>
            </div>
        );
    }

    if (!user || (user.role !== 'pharmacist' && user.role !== 'admin')) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-center">
                <div className="text-6xl mb-4">🚫</div>
                <h1 className="text-3xl font-black text-slate-800">Access Denied</h1>
                <p className="mt-2 text-slate-600">Only pharmacists can access this dashboard.</p>
                <Button className="mt-6 bg-[#16B7A8] text-white font-semibold" onClick={() => router.push('/')}>Go Home</Button>
            </div>
        );
    }

    const medicines = data?.medicines || [];

    return (
        <main className="min-h-screen bg-slate-50 py-16 px-4 md:px-8">
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900">My Medicine Listings</h1>
                        <p className="mt-2 text-slate-500">Manage your medicine inventory, pricing, and approval states.</p>
                    </div>
                    <Button
                        className="bg-[#16B7A8] text-white font-semibold h-12 px-6 rounded-2xl shadow-md hover:-translate-y-0.5 transition-all duration-300"
                        startContent={<FaPlus />}
                        onClick={() => router.push('/pharmacist/add-medicine')}
                    >
                        Add Medicine
                    </Button>
                </div>

                {/* Table */}
                {isLoading ? (
                    <TableSkeleton columns={7} />
                ) : medicines.length > 0 ? (
                    <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-xl">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-200 bg-slate-50/75 text-sm font-semibold text-slate-600">
                                        <th className="py-5 px-6">Medicine</th>
                                        <th className="py-5 px-6">Category</th>
                                        <th className="py-5 px-6">Price</th>
                                        <th className="py-5 px-6">Discount</th>
                                        <th className="py-5 px-6">Stock</th>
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
                                            <td className="py-4 px-6 text-slate-500 font-semibold">{med.discount}%</td>
                                            <td className="py-4 px-6">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${med.stock > 10 ? 'bg-green-50 text-green-700' : med.stock > 0 ? 'bg-orange-50 text-orange-700' : 'bg-red-50 text-red-700'}`}>
                                                    {med.stock} units
                                                </span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${med.status === 'approved' ? 'bg-emerald-50 text-emerald-700' : med.status === 'pending' ? 'bg-blue-50 text-blue-700' : 'bg-rose-50 text-rose-700'}`}>
                                                    {med.status.charAt(0).toUpperCase() + med.status.slice(1)}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <div className="flex items-center justify-center gap-2">
                                                    <Button
                                                        isIconOnly
                                                        size="sm"
                                                        variant="flat"
                                                        className="text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg"
                                                        onClick={() => openEditModal(med)}
                                                    >
                                                        <FaEdit />
                                                    </Button>
                                                    <Button
                                                        isIconOnly
                                                        size="sm"
                                                        variant="flat"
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
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center rounded-[32px] border-2 border-dashed border-slate-300 bg-white py-24 shadow-md">
                        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-cyan-50">
                            <span className="text-4xl">💊</span>
                        </div>
                        <h3 className="text-2xl font-black text-slate-800">No Listings Found</h3>
                        <p className="mt-2 text-slate-500 max-w-sm text-center leading-7">You haven&apos;t added any medicines yet. Click the button above to add your first listing.</p>
                    </div>
                )}
            </div>

            {/* Edit Modal */}
            {isEditOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="relative w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
                        <button
                            className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition"
                            onClick={() => setIsEditOpen(false)}
                        >
                            <FaTimes size={20} />
                        </button>

                        <h2 className="text-3xl font-black text-slate-900 mb-6">Edit Medicine</h2>

                        <form onSubmit={handleEditSubmit} className="space-y-5">
                            <div className="grid gap-5 md:grid-cols-2">

                                <div>
                                    <label className={labelClass}>Medicine Name <span className="text-rose-500">*</span></label>
                                    <input name="name" value={editFormData.name} onChange={handleEditChange} required className={inputClass} />
                                </div>

                                <div>
                                    <label className={labelClass}>Generic Name</label>
                                    <input name="genericName" value={editFormData.genericName} onChange={handleEditChange} className={inputClass} />
                                </div>

                                <div>
                                    <label className={labelClass}>Brand / Strength</label>
                                    <input name="brand" value={editFormData.brand} onChange={handleEditChange} className={inputClass} />
                                </div>

                                <div>
                                    <label className={labelClass}>Category <span className="text-rose-500">*</span></label>
                                    <select name="category" value={editFormData.category} onChange={handleEditChange} required className={`${inputClass} appearance-none cursor-pointer`}>
                                        <option value="">Select Category</option>
                                        {categories.map((cat) => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className={labelClass}>Company Name</label>
                                    <input name="company" value={editFormData.company} onChange={handleEditChange} className={inputClass} />
                                </div>

                                <div>
                                    <label className={labelClass}>Image URL</label>
                                    <input name="image" value={editFormData.image} onChange={handleEditChange} className={inputClass} />
                                </div>

                                <div>
                                    <label className={labelClass}>Price (BDT) <span className="text-rose-500">*</span></label>
                                    <input name="price" type="number" step="0.01" min="0" value={editFormData.price} onChange={handleEditChange} required className={inputClass} />
                                </div>

                                <div>
                                    <label className={labelClass}>Discount (%)</label>
                                    <input name="discount" type="number" step="0.1" min="0" max="100" value={editFormData.discount} onChange={handleEditChange} className={inputClass} />
                                </div>

                                <div>
                                    <label className={labelClass}>Stock (Units) <span className="text-rose-500">*</span></label>
                                    <input name="stock" type="number" min="0" value={editFormData.stock} onChange={handleEditChange} required className={inputClass} />
                                </div>

                                <div className="flex items-center h-full pt-6">
                                    <Checkbox
                                        isSelected={editFormData.prescriptionRequired}
                                        onValueChange={(checked) => setEditFormData(prev => ({ ...prev, prescriptionRequired: checked }))}
                                        className="text-slate-700 font-semibold"
                                        color="secondary"
                                    >
                                        Prescription Required
                                    </Checkbox>
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <label className={labelClass}>Description</label>
                                <textarea
                                    name="description"
                                    value={editFormData.description}
                                    onChange={handleEditChange}
                                    rows={3}
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-[#16B7A8] focus:ring-2 focus:ring-[#16B7A8]/20 hover:border-slate-300 resize-none"
                                />
                            </div>

                            {/* Actions */}
                            <div className="flex gap-4 pt-2">
                                <Button
                                    type="button"
                                    variant="bordered"
                                    className="w-1/3 h-12 rounded-2xl border-slate-300 text-slate-700 font-semibold"
                                    onClick={() => setIsEditOpen(false)}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    isLoading={updateMutation.isPending}
                                    className="w-2/3 h-12 rounded-2xl bg-[#16B7A8] text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                                >
                                    Save Changes
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </main>
    );
}
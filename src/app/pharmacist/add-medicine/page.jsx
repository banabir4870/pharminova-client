"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Checkbox } from '@heroui/react';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { toast } from 'sonner';
import { FaCapsules, FaFolder, FaBuilding, FaTag, FaPercentage, FaBox, FaImage, FaArrowLeft } from 'react-icons/fa';
import { authClient } from '@/lib/auth-client';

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

const inputClass = "w-full h-12 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-[#16B7A8] focus:ring-2 focus:ring-[#16B7A8]/20 hover:border-slate-300";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

export default function AddMedicinePage() {
    const router = useRouter();
    const session = authClient.useSession();
    const user = session.data?.user;

    const [formData, setFormData] = useState({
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

    const addMedicineMutation = useMutation({
        mutationFn: async (newMedicine) => {
            const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/medicines`, {
                ...newMedicine,
                sellerId: user?.id || "anonymous",
                sellerName: user?.name || "Anonymous"
            });
            return response.data;
        },
        onSuccess: (data) => {
            toast.success(data.message || "Medicine added successfully! Awaiting admin approval.");
            router.push('/pharmacist/my-listings');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || "Failed to add medicine.");
        }
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!user) {
            toast.error("Please log in first!");
            return;
        }
        if (user.role !== 'pharmacist' && user.role !== 'admin') {
            toast.error("Access denied. Only pharmacists can add medicines.");
            return;
        }
        if (!formData.name || !formData.price || formData.stock === "") {
            toast.error("Please fill in all required fields.");
            return;
        }

        addMedicineMutation.mutate(formData);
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

    return (
        <main className="min-h-screen bg-slate-50 py-16 px-4">
            <div className="mx-auto max-w-3xl">
                {/* Header */}
                <div className="mb-8 flex items-center gap-4">
                    <button
                        onClick={() => router.push('/pharmacist/my-listings')}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-500 shadow-sm hover:border-[#16B7A8] hover:text-[#16B7A8] transition"
                    >
                        <FaArrowLeft size={14} />
                    </button>
                    <div>
                        <h1 className="text-4xl font-black text-slate-900">Add New Medicine</h1>
                        <p className="mt-1 text-slate-500">Provide details to register this medicine in our pharmacy marketplace catalog.</p>
                    </div>
                </div>

                {/* Form Card */}
                <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid gap-6 md:grid-cols-2">

                            {/* Medicine Name */}
                            <div>
                                <label className={labelClass}>Medicine Name <span className="text-rose-500">*</span></label>
                                <div className="relative">
                                    <FaCapsules className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                                    <input
                                        name="name"
                                        placeholder="e.g. Napa Extra"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className={`${inputClass} pl-9`}
                                    />
                                </div>
                            </div>

                            {/* Generic Name */}
                            <div>
                                <label className={labelClass}>Generic Name</label>
                                <input
                                    name="genericName"
                                    placeholder="e.g. Paracetamol + Caffeine"
                                    value={formData.genericName}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </div>

                            {/* Brand / Strength */}
                            <div>
                                <label className={labelClass}>Brand / Strength</label>
                                <input
                                    name="brand"
                                    placeholder="e.g. 500mg + 65mg"
                                    value={formData.brand}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </div>

                            {/* Category */}
                            <div>
                                <label className={labelClass}>Category <span className="text-rose-500">*</span></label>
                                <div className="relative">
                                    <FaFolder className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={13} />
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        required
                                        className={`${inputClass} pl-9 appearance-none cursor-pointer`}
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map((cat) => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                    <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-slate-400 w-0 h-0"></div>
                                </div>
                            </div>

                            {/* Company Name */}
                            <div>
                                <label className={labelClass}>Company Name</label>
                                <div className="relative">
                                    <FaBuilding className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
                                    <input
                                        name="company"
                                        placeholder="e.g. Beximco Pharmaceuticals Ltd."
                                        value={formData.company}
                                        onChange={handleChange}
                                        className={`${inputClass} pl-9`}
                                    />
                                </div>
                            </div>

                            {/* Image URL */}
                            <div>
                                <label className={labelClass}>Image URL</label>
                                <div className="relative">
                                    <FaImage className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
                                    <input
                                        name="image"
                                        placeholder="e.g. https://domain.com/image.png"
                                        value={formData.image}
                                        onChange={handleChange}
                                        className={`${inputClass} pl-9`}
                                    />
                                </div>
                            </div>

                            {/* Price */}
                            <div>
                                <label className={labelClass}>Price (BDT) <span className="text-rose-500">*</span></label>
                                <div className="relative">
                                    <FaTag className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
                                    <input
                                        name="price"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        placeholder="e.g. 15.00"
                                        value={formData.price}
                                        onChange={handleChange}
                                        required
                                        className={`${inputClass} pl-9`}
                                    />
                                </div>
                            </div>

                            {/* Discount */}
                            <div>
                                <label className={labelClass}>Discount (%)</label>
                                <div className="relative">
                                    <FaPercentage className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
                                    <input
                                        name="discount"
                                        type="number"
                                        step="0.1"
                                        min="0"
                                        max="100"
                                        placeholder="e.g. 5"
                                        value={formData.discount}
                                        onChange={handleChange}
                                        className={`${inputClass} pl-9`}
                                    />
                                </div>
                            </div>

                            {/* Stock */}
                            <div>
                                <label className={labelClass}>Initial Stock (Units) <span className="text-rose-500">*</span></label>
                                <div className="relative">
                                    <FaBox className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
                                    <input
                                        name="stock"
                                        type="number"
                                        min="0"
                                        placeholder="e.g. 100"
                                        value={formData.stock}
                                        onChange={handleChange}
                                        required
                                        className={`${inputClass} pl-9`}
                                    />
                                </div>
                            </div>

                            {/* Prescription Required */}
                            <div className="flex items-center h-full pt-7">
                                <Checkbox
                                    isSelected={formData.prescriptionRequired}
                                    onValueChange={(checked) => setFormData(prev => ({ ...prev, prescriptionRequired: checked }))}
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
                                placeholder="Describe the usage, dosage, side effects, etc..."
                                value={formData.description}
                                onChange={handleChange}
                                rows={4}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-[#16B7A8] focus:ring-2 focus:ring-[#16B7A8]/20 hover:border-slate-300 resize-none"
                            />
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 pt-2">
                            <Button
                                type="button"
                                variant="bordered"
                                className="w-1/3 h-12 rounded-2xl border-slate-300 text-slate-700 font-semibold"
                                onClick={() => router.push('/pharmacist/my-listings')}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                isLoading={addMedicineMutation.isPending}
                                className="w-2/3 h-12 rounded-2xl bg-[#16B7A8] text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                            >
                                Add Medicine
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
}
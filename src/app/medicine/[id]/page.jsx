"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { Button, Chip } from "@heroui/react";
import {
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
  FaShoppingCart,
  FaBolt,
  FaPlus,
  FaMinus,
  FaChevronLeft,
  FaCapsules,
  FaShieldAlt,
  FaTruck,
  FaUndo,
  FaTag
} from "react-icons/fa";
import MedicineCard from "@/components/allMedicines/MedicineCard";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export default function MedicineDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;
  const [quantity, setQuantity] = useState(1);
  const queryClient = useQueryClient();
  const session = authClient.useSession();
  const userId = session?.data?.user?.id || "guest";

  // 1. Fetch medicine details by id
  const { data: medicine, isLoading, error } = useQuery({
    queryKey: ["medicine", id],
    queryFn: async () => {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/medicines/${id}`);
      return response.data;
    },
    enabled: !!id
  });

  // 2. Fetch related medicines (same category)
  const { data: relatedData } = useQuery({
    queryKey: ["related-medicines", medicine?.category],
    queryFn: async () => {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/medicines`, {
        params: { categories: medicine?.category, limit: 4 }
      });
      return response.data;
    },
    enabled: !!medicine?.category
  });

  const relatedMedicines = (relatedData?.medicines || []).filter(
    (item) => item._id !== id
  );

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      const currentPrice = medicine?.discount > 0 ? parseFloat((medicine.price - (medicine.price * medicine.discount) / 100).toFixed(2)) : medicine?.price;
      return axios.post(`${process.env.NEXT_PUBLIC_API_URL}/cart`, {
        userId,
        medicineId: id,
        quantity,
        price: currentPrice
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart", userId] });
      toast.success(`${medicine?.name} (×${quantity}) added to cart!`);
    },
    onError: () => {
      toast.error("Failed to add to cart. Please try again.");
    }
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-[#16B7A8] border-t-transparent"></div>
      </div>
    );
  }

  if (error || !medicine) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 text-center px-4">
        <div className="text-6xl mb-4">⚠️</div>
        <h1 className="text-3xl font-black text-slate-800">Medicine Not Found</h1>
        <p className="mt-2 text-slate-600">The medicine listing you are looking for does not exist or has been removed.</p>
        <Button className="mt-6 bg-[#16B7A8] text-white font-semibold" onClick={() => router.push("/all-medicines")}>
          Back to Medicines
        </Button>
      </div>
    );
  }

  const {
    name,
    image,
    category,
    company,
    brand,
    genericName,
    price,
    discount = 0,
    stock = 0,
    description,
    prescriptionRequired,
    rating = 5.0,
    reviewCount = 0
  } = medicine;

  const finalPrice = discount > 0 ? (price - (price * discount) / 100).toFixed(2) : price;

  const renderStars = (ratingVal) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (ratingVal >= i) {
        stars.push(<FaStar key={i} className="text-yellow-400" />);
      } else if (ratingVal >= i - 0.5) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-yellow-400" />);
      }
    }
    return stars;
  };

  const handleAddToCart = () => addToCartMutation.mutate();

  const handleBuyNow = () => {
    addToCartMutation.mutate(undefined, {
      onSuccess: () => router.push("/user/my-cart")
    });
  };

  return (
    <main className="min-h-screen bg-slate-50 py-16 px-4 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-8 flex items-center gap-2 text-slate-600 hover:text-[#16B7A8] font-semibold transition"
        >
          <FaChevronLeft size={14} />
          <span>Back</span>
        </button>

        {/* Main Details Card */}
        <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white p-6 md:p-10 shadow-xl">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Left: Image Box */}
            <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-slate-100 bg-slate-50">
              <Image
                src={image || "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800"}
                alt={name}
                fill
                priority
                className="object-cover"
              />
              {discount > 0 && (
                <div className="absolute left-6 top-6 flex h-14 w-14 items-center justify-center rounded-full bg-rose-500 font-bold text-white shadow-lg text-sm">
                  -{discount}%
                </div>
              )}
            </div>

            {/* Right: Info Box */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <Chip className="bg-[#16B7A8] text-white font-bold">{category}</Chip>
                  <Chip
                    color={prescriptionRequired ? "danger" : "success"}
                    variant="flat"
                    className="font-semibold"
                  >
                    {prescriptionRequired ? "Prescription Required" : "OTC (Over The Counter)"}
                  </Chip>
                </div>

                <h1 className="mt-4 text-4xl font-black text-slate-900 md:text-5xl">{name}</h1>
                <p className="mt-1 text-base text-[#16B7A8] font-bold">{brand}</p>

                {genericName && (
                  <div className="mt-4 rounded-2xl bg-slate-50 p-4 border border-slate-100">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      Generic Formulation
                    </span>
                    <span className="text-sm font-semibold text-slate-700 mt-1 block">
                      {genericName}
                    </span>
                  </div>
                )}

                {/* Rating & Reviews */}
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex gap-0.5">{renderStars(rating)}</div>
                  <span className="text-sm font-bold text-slate-800">{rating}</span>
                  <span className="text-slate-300">|</span>
                  <span className="text-sm font-semibold text-slate-500">{reviewCount} Reviews</span>
                </div>

                <div className="my-6 h-px bg-slate-200" />

                {/* Pricing Box */}
                <div className="flex items-baseline gap-4">
                  {discount > 0 ? (
                    <>
                      <span className="text-4xl font-black text-[#0F4C81]">৳ {finalPrice}</span>
                      <span className="text-lg font-bold text-slate-400 line-through">৳ {price}</span>
                    </>
                  ) : (
                    <span className="text-4xl font-black text-[#0F4C81]">৳ {price}</span>
                  )}
                </div>

                {/* Seller & Manufacturer Info */}
                <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                  <div className="rounded-xl border border-slate-100 p-3.5 bg-slate-50/50">
                    <span className="text-xs font-bold text-slate-400 block">MANUFACTURER</span>
                    <span className="font-bold text-slate-700 block mt-1">{company || "Unknown"}</span>
                  </div>
                  <div className="rounded-xl border border-slate-100 p-3.5 bg-slate-50/50">
                    <span className="text-xs font-bold text-slate-400 block">AVAILABILITY</span>
                    <span
                      className={`font-bold block mt-1 ${
                        stock > 20 ? "text-emerald-600" : stock > 0 ? "text-amber-500" : "text-rose-600"
                      }`}
                    >
                      {stock > 20 ? "In Stock" : stock > 0 ? "Limited Stock" : "Out of Stock"} ({stock} units)
                    </span>
                  </div>
                </div>

                {/* Description */}
                <div className="mt-6">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Product Description</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600 bg-slate-50/50 rounded-2xl p-4 border border-slate-100">
                    {description || "No description provided by the pharmacist. Please consult a registered doctor before usage."}
                  </p>
                </div>
              </div>

              {/* Purchase Actions */}
              <div className="mt-8">
                {stock > 0 ? (
                  <div className="flex flex-col sm:flex-row gap-4 items-center">
                    {/* Quantity Selector */}
                    <div className="flex h-14 items-center rounded-2xl border border-slate-200 bg-slate-50 px-2">
                      <Button
                        isIconOnly
                        variant="light"
                        className="text-slate-500 rounded-xl"
                        isDisabled={quantity <= 1}
                        onClick={() => setQuantity(quantity - 1)}
                      >
                        <FaMinus size={12} />
                      </Button>
                      <span className="w-12 text-center font-bold text-slate-800 text-lg">{quantity}</span>
                      <Button
                        isIconOnly
                        variant="light"
                        className="text-slate-500 rounded-xl"
                        isDisabled={quantity >= stock}
                        onClick={() => setQuantity(quantity + 1)}
                      >
                        <FaPlus size={12} />
                      </Button>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-1 gap-3 w-full">
                      <Button
                        onClick={handleAddToCart}
                        startContent={<FaShoppingCart />}
                        className="h-14 flex-1 rounded-2xl border-2 border-[#16B7A8] bg-transparent text-[#16B7A8] font-bold shadow-md hover:bg-[#16B7A8] hover:text-white transition duration-300"
                      >
                        Add to Cart
                      </Button>
                      <Button
                        onClick={handleBuyNow}
                        startContent={<FaBolt />}
                        className="h-14 flex-1 rounded-2xl bg-[#16B7A8] text-white font-bold shadow-lg hover:-translate-y-0.5 transition duration-300"
                      >
                        Buy Now
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button className="h-14 w-full rounded-2xl bg-slate-200 text-slate-400 font-bold" isDisabled>
                    Out of Stock
                  </Button>
                )}

                {/* Trust Badges */}
                <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-6 text-center text-[11px] font-bold text-slate-500">
                  <div className="flex flex-col items-center gap-1.5">
                    <FaShieldAlt className="text-[#16B7A8] text-base" />
                    <span>100% Genuine</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <FaTruck className="text-[#16B7A8] text-base" />
                    <span>Fast Delivery</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <FaUndo className="text-[#16B7A8] text-base" />
                    <span>Easy Return</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedMedicines.length > 0 && (
          <section className="mt-20">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100 text-[#16B7A8]">
                <FaCapsules size={16} />
              </div>
              <h2 className="text-3xl font-black text-slate-900">Related Medicines</h2>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {relatedMedicines.map((item) => (
                <MedicineCard key={item._id} medicine={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

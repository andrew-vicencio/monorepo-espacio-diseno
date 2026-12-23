"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import type { ProductCard } from "./ProductCatalogue";

type ProductModalProps = {
    // Kept after closing, so the details stay put while the modal fades out.
    product: ProductCard | null;
    open: boolean;
    onClose: () => void;
};

// The whole photo, uncropped, with the product's details beside it.
const ProductModal = ({ product, open, onClose }: ProductModalProps) => {
    const onCategoryPage = usePathname()?.replace(/\/$/, "") === product?.url;

    return (
        <Dialog open={open} onClose={onClose} className="relative z-50">
            <DialogBackdrop
                transition
                className="fixed inset-0 bg-black/60 backdrop-blur-sm transition duration-200 ease-out data-[closed]:opacity-0"
            />
            <div className="fixed inset-0 flex items-center justify-center p-4 md:p-8">
                <DialogPanel
                    transition
                    className="relative w-full max-w-5xl max-h-full overflow-y-auto flex flex-col md:flex-row bg-card rounded-2xl shadow-2xl transition duration-200 ease-out data-[closed]:opacity-0 data-[closed]:scale-95"
                >
                    {product && (
                        <>
                            <div className="md:flex-1 min-h-48 flex items-center justify-center bg-light-grey/10 p-4 md:p-8">
                                {product.fullImage && (
                                    <img
                                        src={product.fullImage}
                                        alt={product.alt}
                                        className="max-w-full max-h-[50svh] md:max-h-[75svh] object-contain rounded-lg dark:bg-white"
                                    />
                                )}
                            </div>

                            <div className="md:w-80 flex-shrink-0 flex flex-col gap-4 p-6 md:p-8">
                                <div className="flex flex-col gap-1 pr-8">
                                    <p className="font-source-sans text-xs uppercase tracking-[0.2em] text-espacio-red">
                                        {product.category}
                                    </p>
                                    <DialogTitle className="font-montserrat text-2xl font-light">
                                        {product.name}
                                    </DialogTitle>
                                </div>

                                {product.tags.length > 0 && (
                                    <ul className="flex flex-wrap gap-2" aria-label="Tags">
                                        {product.tags.map((tag) => (
                                            <li
                                                key={tag}
                                                className="rounded-full border border-light-grey/50 px-3 py-1 font-source-sans text-xs text-dark-grey"
                                            >
                                                {tag}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {product.description && (
                                    <p className="font-source-sans text-dark-grey leading-relaxed whitespace-pre-line">
                                        {product.description}
                                    </p>
                                )}

                                {!onCategoryPage && (
                                    <Link
                                        href={product.url}
                                        className="mt-auto pt-4 font-source-sans text-sm font-semibold uppercase tracking-wider text-espacio-red hover:underline underline-offset-4"
                                    >
                                        More {product.category} <span aria-hidden>→</span>
                                    </Link>
                                )}
                            </div>
                        </>
                    )}

                    <button
                        className="absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-dark-grey hover:text-espacio-red hover:bg-light-grey/10 transition-colors"
                        aria-label="Close"
                        onClick={onClose}
                    >
                        <FontAwesomeIcon icon={faXmark} className="text-lg" />
                    </button>
                </DialogPanel>
            </div>
        </Dialog>
    );
};

export default ProductModal;

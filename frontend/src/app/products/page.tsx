import type { Metadata } from "next";
import ProductGrid from "@/components/home/ProductGrid";
import ProductCatalogue from "@/components/products/ProductCatalogue";
import { getProductCatalogue } from "@/lib/products";
import { getHomePage } from "@/lib/homePage";

export const metadata: Metadata = {
    title: "Products",
    description:
        "Browse Espacio Diseño's range of ergonomic office furniture and fit-out products — desking, seating, storage, and more for Philippine offices and commercial spaces.",
    alternates: {
        canonical: "https://espaciodiseno.com.ph/products",
    },
    openGraph: {
        title: "Products | Espacio Diseño",
        description:
            "Browse Espacio Diseño's range of ergonomic office furniture and fit-out products — desking, seating, storage, and more for Philippine offices and commercial spaces.",
        url: "https://espaciodiseno.com.ph/products",
        images: [
            {
                url: "/images/lounge.jpg",
                width: 1200,
                height: 630,
                alt: "Espacio Diseño office furniture and products",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
    },
};

export default async function ProductsPage() {
    const [{ products, groups }, { productsSection }] = await Promise.all([
        getProductCatalogue(),
        getHomePage(),
    ]);

    return (
        <main className="flex flex-col gap-16 md:gap-20 pt-24 pb-16 md:pb-20">
            <ProductGrid heading={productsSection} compact />
            <ProductCatalogue title="Latest Products" products={products} groups={groups} />
        </main>
    );
}

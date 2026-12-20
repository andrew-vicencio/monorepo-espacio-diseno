import type { Metadata } from "next";
import ProductGrid from "@/components/home/ProductGrid";
import ProductCatalogue from "@/components/products/ProductCatalogue";
import { getHomePage } from "@/lib/homePage";
import { getProductCatalogue } from "@/lib/products";
import { getProductsPage } from "@/lib/productsPage";
import { getProductCategories } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
    return pageMetadata((await getProductsPage()).seo, "/products");
}

export default async function ProductsPage() {
    const [content, { products, groups }, { productsSection }, categories] = await Promise.all([
        getProductsPage(),
        getProductCatalogue(),
        getHomePage(),
        getProductCategories(),
    ]);

    return (
        <main className="flex flex-col gap-16 md:gap-20 pt-24 pb-16 md:pb-20">
            <ProductGrid heading={productsSection} categories={categories} compact />
            <ProductCatalogue title={content.title} products={products} groups={groups} />
        </main>
    );
}

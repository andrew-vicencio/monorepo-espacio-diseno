import type { Metadata } from "next";
import { getHomePage } from "@/lib/homePage";
import { getProductCatalogue } from "@/lib/products";
import { getProductsPage } from "@/lib/productsPage";
import { getProductCategories } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
import ProductsView from "./ProductsView";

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
        <ProductsView
            heading={productsSection}
            categories={categories}
            title={content.title}
            products={products}
            groups={groups}
        />
    );
}

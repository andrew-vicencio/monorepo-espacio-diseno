"use client";

import ProductsView from "@/app/products/ProductsView";
import type { SanityProductCategory } from "@/components/home/ProductGrid";
import PreviewPage from "@/components/preview/PreviewPage";
import { HOME_PAGE_QUERY, toHomePage, type HomePageContent } from "@/lib/homePage";
import { toProductCatalogue, type SanityProduct } from "@/lib/products";
import { PRODUCTS_PAGE_QUERY, toProductsPage, type ProductsPage } from "@/lib/productsPage";
import { PRODUCT_CATEGORIES_QUERY, PRODUCTS_QUERY } from "@/lib/queries";

type Drafts = {
    page: ProductsPage | null;
    home: HomePageContent | null;
    products: SanityProduct[];
    categories: SanityProductCategory[];
};

export default function ProductsPreviewPage() {
    return (
        <PreviewPage<Drafts>
            queries={{
                page: PRODUCTS_PAGE_QUERY,
                home: HOME_PAGE_QUERY,
                products: PRODUCTS_QUERY,
                categories: PRODUCT_CATEGORIES_QUERY,
            }}
        >
            {({ page, home, products, categories }) => (
                <ProductsView
                    heading={toHomePage(home).productsSection}
                    categories={categories}
                    title={toProductsPage(page).title}
                    {...toProductCatalogue(products, categories)}
                />
            )}
        </PreviewPage>
    );
}

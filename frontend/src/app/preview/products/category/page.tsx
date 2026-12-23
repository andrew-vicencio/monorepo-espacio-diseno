"use client";

import { useSearchParams } from "next/navigation";
import ProductsView from "@/app/products/ProductsView";
import type { SanityProductCategory } from "@/components/home/ProductGrid";
import PreviewMessage from "@/components/preview/PreviewMessage";
import PreviewPage from "@/components/preview/PreviewPage";
import { HOME_PAGE_QUERY, toHomePage, type HomePageContent } from "@/lib/homePage";
import {
    CATEGORY_PAGES_QUERY,
    inCategory,
    toCategoryPages,
    toProductCatalogue,
    type CategoryPage,
    type SanityProduct,
} from "@/lib/products";
import { PRODUCT_CATEGORIES_QUERY, PRODUCTS_QUERY } from "@/lib/queries";

type Drafts = {
    pages: CategoryPage[];
    home: HomePageContent | null;
    products: SanityProduct[];
    categories: SanityProductCategory[];
};

export default function CategoryPreviewPage() {
    const slug = useSearchParams().get("slug");

    return (
        <PreviewPage<Drafts>
            key={slug}
            queries={{
                pages: CATEGORY_PAGES_QUERY,
                home: HOME_PAGE_QUERY,
                products: PRODUCTS_QUERY,
                categories: PRODUCT_CATEGORIES_QUERY,
            }}
        >
            {({ pages, home, products, categories }) => {
                const category = toCategoryPages(pages).find((c) => c.slug === slug);

                if (!category)
                    return <PreviewMessage>No category has this address.</PreviewMessage>;

                return (
                    <ProductsView
                        heading={toHomePage(home).productsSection}
                        categories={categories}
                        title={category.title}
                        {...inCategory(toProductCatalogue(products, categories), category.slug)}
                    />
                );
            }}
        </PreviewPage>
    );
}

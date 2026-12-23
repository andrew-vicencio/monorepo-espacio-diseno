import React from "react";
import ProductGrid from "@/components/home/ProductGrid";
import ProductCatalogue from "@/components/products/ProductCatalogue";

type ProductsViewProps = Pick<React.ComponentProps<typeof ProductGrid>, "heading" | "categories"> &
    React.ComponentProps<typeof ProductCatalogue>;

const ProductsView = ({ heading, categories, ...catalogue }: ProductsViewProps) => (
    <div className="flex flex-col gap-16 md:gap-20 pt-24 pb-16 md:pb-20">
        <ProductGrid heading={heading} categories={categories} compact />
        <ProductCatalogue {...catalogue} />
    </div>
);

export default ProductsView;

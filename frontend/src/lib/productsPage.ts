import { cache } from "react";
import defaults from "@/content/productsPage.json";
import { client } from "./sanity";
import type { Seo } from "./seo";

export interface ProductsPage {
    title: string;
    seo: Seo;
}

const PRODUCTS_PAGE_QUERY = `*[_id == "productsPage"][0]{
  title,
  seo{ ..., "shareImage": select(defined(shareImage.asset) => shareImage) }
}`;

// Today's content stands in until the Products Page document has its text.
export const getProductsPage = cache(async (): Promise<ProductsPage> => {
    const doc: ProductsPage | null = await client.fetch(PRODUCTS_PAGE_QUERY);
    return doc?.title ? doc : (defaults as ProductsPage);
});

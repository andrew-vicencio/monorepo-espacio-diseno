import { cache } from "react";
import type { SanityImageSource } from "@sanity/image-url";
import type { FilterGroup, ProductCard } from "@/components/products/ProductCatalogue";
import productsData from "@/data/products.json";
import type { ProductsByCategory } from "@/data/types";
import { getProductCategories, getProducts } from "@/lib/queries";
import { client } from "@/lib/sanity";
import { focusPosition, urlFor } from "@/lib/sanityImage";
import type { Seo } from "@/lib/seo";
import { capitalize } from "@/utils/utils";

export type SanityProduct = {
    _id: string;
    name: string;
    tags?: string[];
    description?: string;
    image?: SanityImageSource & { alt?: string };
    category?: { title: string; slug: { current: string } };
};

export type SanityCategory = { slug: { current: string } };

export type CategoryPage = { slug: string; title: string; seo?: Seo | null };

export const CATEGORY_PAGES_QUERY = `*[_type == "productCategory" && defined(slug.current)] | order(_createdAt asc){
  "slug": slug.current,
  title,
  "seo": select(defined(seo.title) => seo{ ..., "shareImage": select(defined(shareImage.asset) => shareImage) })
}`;

// One page per category; the local product list's categories stand in when Sanity has none.
export function toCategoryPages(categories: CategoryPage[]): CategoryPage[] {
    return categories.length > 0
        ? categories
        : Object.keys(productsData).map((slug) => ({ slug, title: capitalize(slug) }));
}

export const getCategoryPages = cache(async () =>
    toCategoryPages(await client.fetch(CATEGORY_PAGES_QUERY)),
);

// Takes one product from each category in turn, so the fallback list is mixed.
function interleavedLocalProducts(): ProductCard[] {
    const categories = Object.entries(productsData as ProductsByCategory);
    const longest = Math.max(...categories.map(([, items]) => items.length));

    return Array.from({ length: longest }, (_, i) =>
        categories.flatMap(([slug, items]) =>
            items[i]
                ? [
                      {
                          id: items[i]._id,
                          name: items[i].name,
                          category: capitalize(slug),
                          categorySlug: slug,
                          url: `/products/${slug}`,
                          image: items[i].image,
                          fullImage: items[i].image,
                          alt: items[i].name,
                          tags: items[i].tags ?? [],
                          description: items[i].description,
                      },
                  ]
                : [],
        ),
    ).flat();
}

// One filter section per category, listing the tags its products use.
function filterGroups(products: ProductCard[], categoryOrder: string[]): FilterGroup[] {
    return categoryOrder
        .map((slug) => {
            const inCategory = products.filter((p) => p.categorySlug === slug);
            const tags = [...new Set(inCategory.flatMap((p) => p.tags))].sort();

            return { slug, title: inCategory[0]?.category ?? capitalize(slug), tags };
        })
        .filter((group) => group.tags.length > 0);
}

// Every product (newest first from Sanity, else mixed from the local data) and its filters.
export function toProductCatalogue(sanityProducts: SanityProduct[], categories: SanityCategory[]) {
    const useSanity = sanityProducts.length > 0;

    const products: ProductCard[] = useSanity
        ? sanityProducts.map((p) => ({
              id: p._id,
              name: p.name,
              category: p.category?.title ?? "",
              categorySlug: p.category?.slug.current ?? "",
              url: p.category ? `/products/${p.category.slug.current}` : "/products",
              // Not cropped: from tablet up the cards aren't square.
              image: p.image
                  ? urlFor(p.image).width(800).fit("max").format("webp").quality(80).url()
                  : undefined,
              ...(focusPosition(p.image) ? { imagePosition: focusPosition(p.image) } : {}),
              fullImage: p.image
                  ? urlFor(p.image).width(1600).fit("max").format("webp").quality(80).url()
                  : undefined,
              alt: p.image?.alt ?? p.name,
              tags: p.tags ?? [],
              description: p.description,
          }))
        : interleavedLocalProducts();

    const categoryOrder = useSanity
        ? categories.map((c) => c.slug.current)
        : Object.keys(productsData);

    return { products, groups: filterGroups(products, categoryOrder) };
}

export const getProductCatalogue = cache(async () => {
    const [products, categories] = await Promise.all([getProducts(), getProductCategories()]);

    return toProductCatalogue(products, categories);
});

// One category's part of the catalogue.
export const inCategory = (
    { products, groups }: ReturnType<typeof toProductCatalogue>,
    slug: string,
) => ({
    products: products.filter((p) => p.categorySlug === slug),
    groups: groups.filter((g) => g.slug === slug),
});

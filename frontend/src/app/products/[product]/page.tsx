import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/home/ProductGrid";
import ProductCatalogue from "@/components/products/ProductCatalogue";
import { getHomePage } from "@/lib/homePage";
import { getCategoryPages, getProductCatalogue } from "@/lib/products";
import { getProductCategories } from "@/lib/queries";
import { OPEN_GRAPH_BASE, pageMetadata } from "@/lib/seo";

const SITE_URL = "https://espaciodiseno.com.ph";

interface ProductPageProps {
    params: Promise<{ product: string }>;
}

// One page per product category.
export async function generateStaticParams() {
    return (await getCategoryPages()).map(({ slug }) => ({ product: slug }));
}

async function getCategory(slug: string) {
    const [categories, catalogue] = await Promise.all([getCategoryPages(), getProductCatalogue()]);
    const category = categories.find((c) => c.slug === slug);

    if (!category) notFound();

    return {
        category,
        products: catalogue.products.filter((p) => p.categorySlug === slug),
        groups: catalogue.groups.filter((g) => g.slug === slug),
    };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
    const { product } = await params;
    const { category, products } = await getCategory(product);

    if (category.seo) return pageMetadata(category.seo, `/products/${product}`);

    // Without its own SEO, a category gets standard text and its first product's photo.
    const { title } = category;
    const firstImage = products[0]?.fullImage ?? "/images/lounge.jpg";
    const canonicalUrl = `${SITE_URL}/products/${product}`;

    return {
        title,
        description: `Shop ${title} from Espacio Diseño — ergonomic and commercial-grade office furniture designed for Philippine workplaces. Browse our full range of ${title.toLowerCase()} solutions.`,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            ...OPEN_GRAPH_BASE,
            title: `${title} | Espacio Diseño`,
            description: `Shop ${title} from Espacio Diseño — ergonomic and commercial-grade office furniture designed for Philippine workplaces.`,
            url: canonicalUrl,
            images: [
                {
                    url: firstImage,
                    width: 1200,
                    height: 630,
                    alt: `Espacio Diseño ${title}`,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: `${title} | Espacio Diseño`,
            description: `Shop ${title} from Espacio Diseño — ergonomic and commercial-grade office furniture designed for Philippine workplaces.`,
        },
    };
}

export default async function AllProductsPage({ params }: ProductPageProps) {
    const { product } = await params;
    const [{ category, products, groups }, { productsSection }, categories] = await Promise.all([
        getCategory(product),
        getHomePage(),
        getProductCategories(),
    ]);

    const { title } = category;
    const firstImage = products[0]?.fullImage ?? `${SITE_URL}/images/lounge.jpg`;

    const productCategoryJsonLd = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: `${title} — Espacio Diseño`,
        description: `${title} products from Espacio Diseño, a Philippines-based interior design and fit-out company.`,
        url: `${SITE_URL}/products/${product}`,
        numberOfItems: products.length,
        itemListElement: products.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
                "@type": "Product",
                name: item.name,
                image: item.fullImage ?? firstImage,
                brand: {
                    "@type": "Brand",
                    name: "Espacio Diseño",
                },
                offers: {
                    "@type": "Offer",
                    url: `${SITE_URL}/products/${product}`,
                    priceCurrency: "PHP",
                    availability: "https://schema.org/InStock",
                    seller: {
                        "@type": "Organization",
                        name: "Espacio Diseño, Inc.",
                    },
                },
            },
        })),
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productCategoryJsonLd) }}
            />
            <main className="flex flex-col gap-16 md:gap-20 pt-24 pb-16 md:pb-20">
                <ProductGrid heading={productsSection} categories={categories} compact />
                <ProductCatalogue title={title} products={products} groups={groups} />
            </main>
        </>
    );
}

import type { Metadata } from "next";
import ProductGrid from "@/components/home/ProductGrid";
import ProductCatalogue from "@/components/products/ProductCatalogue";
import productsData from "@/data/products.json";
import type { ProductsByCategory } from "@/data/types";
import { getProductCatalogue } from "@/lib/products";
import { getHomePage } from "@/lib/homePage";
import { capitalize } from "@/utils/utils";

const products = productsData as ProductsByCategory;

interface ProductPageProps {
    params: Promise<{ product: string }>;
}

// Pre-render one page per product category slug at build time.
// To re-add Sanity later: fetch slugs via `client.fetch(PRODUCT_CATEGORIES_QUERY)`.
export function generateStaticParams() {
    return Object.keys(products).map((product) => ({ product }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
    const { product } = await params;
    const title = capitalize(product);
    const items = products[product] ?? [];
    const firstImage = items[0]?.image ?? "/images/lounge.jpg";
    const canonicalUrl = `https://espaciodiseno.com.ph/products/${product}`;

    return {
        title,
        description: `Shop ${title} from Espacio Diseño — ergonomic and commercial-grade office furniture designed for Philippine workplaces. Browse our full range of ${title.toLowerCase()} solutions.`,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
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
    const [catalogue, { productsSection }] = await Promise.all([
        getProductCatalogue(),
        getHomePage(),
    ]);

    // Structured data still comes from the local product list.
    const items = products[product] ?? [];
    const title = capitalize(product);
    const firstImage = items[0]?.image ?? "https://espaciodiseno.com.ph/images/lounge.jpg";

    const productCategoryJsonLd = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: `${title} — Espacio Diseño`,
        description: `${title} products from Espacio Diseño, a Philippines-based interior design and fit-out company.`,
        url: `https://espaciodiseno.com.ph/products/${product}`,
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
                "@type": "Product",
                name: item.name,
                image: item.image ?? firstImage,
                brand: {
                    "@type": "Brand",
                    name: "Espacio Diseño",
                },
                offers: {
                    "@type": "Offer",
                    url: `https://espaciodiseno.com.ph/products/${product}`,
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
                <ProductGrid heading={productsSection} compact />
                <ProductCatalogue
                    title={title}
                    products={catalogue.products.filter((p) => p.categorySlug === product)}
                    groups={catalogue.groups.filter((g) => g.slug === product)}
                />
            </main>
        </>
    );
}

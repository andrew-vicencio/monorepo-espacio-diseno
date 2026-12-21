"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowDownWideShort,
    faArrowUpShortWide,
    faChevronDown,
} from "@fortawesome/free-solid-svg-icons";
import { FadeIn, revealViewport, SlideUp } from "@/components/animations/animations";
import ProductModal from "./ProductModal";

export type ProductCard = {
    id: string;
    name: string;
    category: string;
    categorySlug: string;
    url: string;
    image?: string;
    // The editor's focus point on the photo, as a CSS position.
    imagePosition?: string;
    // Uncropped, for the modal.
    fullImage?: string;
    alt: string;
    tags: string[];
    description?: string;
};

export type FilterGroup = { slug: string; title: string; tags: string[] };

type SortOrder = "desc" | "asc";

type TagUpdate = (tags: Set<string>) => Set<string>;

// Tablet and up: the catalogue fits one screen and pages through. Phones scroll endlessly.
const PAGED_QUERY = "(min-width: 768px)";

// A page from tablet up, or a batch on phones.
const PAGE_SIZE = 12;

// Keyed by category, since the same tag can appear under more than one.
const tagKey = (categorySlug: string, tag: string) => `${categorySlug}/${tag}`;

const toggled = (set: Set<string>, key: string) => {
    const next = new Set(set);
    if (!next.delete(key)) next.add(key);
    return next;
};

// First, last and the current page's neighbours, with null marking a gap.
const pageNumbers = (current: number, count: number) => {
    const pages = [...new Set([1, current - 1, current, current + 1, count])]
        .filter((n) => n >= 1 && n <= count)
        .sort((a, b) => a - b);

    return pages.flatMap((n, i) => (i > 0 && n - pages[i - 1] > 1 ? [null, n] : [n]));
};

// Pulses as a placeholder until the photo has loaded, then fades the photo in.
const ProductImage = ({ src, alt, position }: { src?: string; alt: string; position?: string }) => {
    const imgRef = useRef<HTMLImageElement>(null);
    const [loaded, setLoaded] = useState(false);

    // A cached photo can finish before hydration, when onLoad has no listener yet.
    useEffect(() => {
        if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) setLoaded(true);
    }, []);

    return (
        <div
            className={`relative aspect-square md:aspect-auto md:flex-1 md:min-h-0 rounded-xl overflow-hidden shadow-md group-hover:shadow-xl transition-shadow duration-300 mb-2 ${loaded ? "" : "bg-light-grey/20 animate-pulse"}`}
        >
            {src && (
                <img
                    ref={imgRef}
                    src={src}
                    alt={alt}
                    loading="lazy"
                    onLoad={() => setLoaded(true)}
                    style={{ objectPosition: position }}
                    className={`absolute inset-0 w-full h-full object-cover transition-[transform,opacity] duration-500 group-hover:scale-105 ${loaded ? "opacity-100" : "opacity-0"}`}
                />
            )}
        </div>
    );
};

type FilterColumnProps = {
    groups: FilterGroup[];
    selectedTags: Set<string>;
    onChange: (update: TagUpdate) => void;
};

const FilterColumn = ({ groups, selectedTags, onChange }: FilterColumnProps) => {
    // A lone section (on a category page) starts open.
    const [openGroups, setOpenGroups] = useState(
        () => new Set(groups.length === 1 ? [groups[0].slug] : []),
    );

    return (
        <aside
            className="w-full md:w-44 lg:w-56 flex-shrink-0 md:max-h-full md:overflow-y-auto"
            aria-label="Filter products"
        >
            <div className="flex items-center justify-between pb-3 border-b border-light-grey/30">
                <p className="font-source-sans text-xs uppercase tracking-[0.2em] font-semibold">
                    Filter
                </p>
                {selectedTags.size > 0 && (
                    <button
                        className="font-source-sans text-xs uppercase tracking-wider text-espacio-red"
                        onClick={() => onChange(() => new Set())}
                    >
                        Clear
                    </button>
                )}
            </div>
            <ul>
                {groups.map((group) => {
                    const isOpen = openGroups.has(group.slug);
                    const panelId = `filter-${group.slug}`;
                    const activeCount = group.tags.filter((tag) =>
                        selectedTags.has(tagKey(group.slug, tag)),
                    ).length;

                    return (
                        <li key={group.slug} className="border-b border-light-grey/30">
                            <button
                                className="w-full flex items-center justify-between py-3 font-montserrat text-sm font-light text-left"
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => setOpenGroups((open) => toggled(open, group.slug))}
                            >
                                <span>
                                    {group.title}
                                    {activeCount > 0 && (
                                        <span className="ml-2 text-espacio-red">
                                            ({activeCount})
                                        </span>
                                    )}
                                </span>
                                <FontAwesomeIcon
                                    icon={faChevronDown}
                                    className={`text-xs text-light-grey transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                                />
                            </button>
                            <AnimatePresence initial={false}>
                                {isOpen && (
                                    <motion.div
                                        id={panelId}
                                        className="overflow-hidden"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.25, ease: "easeOut" }}
                                    >
                                        <div className="flex flex-wrap gap-2 pb-4">
                                            {group.tags.map((tag) => {
                                                const key = tagKey(group.slug, tag);
                                                const active = selectedTags.has(key);

                                                return (
                                                    <button
                                                        key={tag}
                                                        className={`rounded-full border px-3 py-1 font-source-sans text-xs transition-colors ${active ? "bg-espacio-red border-espacio-red text-white" : "border-light-grey/50 text-dark-grey hover:border-espacio-red hover:text-espacio-red"}`}
                                                        aria-pressed={active}
                                                        onClick={() =>
                                                            onChange((tags) => toggled(tags, key))
                                                        }
                                                    >
                                                        {tag}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </li>
                    );
                })}
            </ul>
        </aside>
    );
};

type PaginationProps = { current: number; count: number; onChange: (page: number) => void };

const Pagination = ({ current, count, onChange }: PaginationProps) => (
    <nav
        className="hidden md:flex items-center justify-center gap-1 font-source-sans text-xs uppercase tracking-[0.2em]"
        aria-label="Product pages"
    >
        <button
            className="px-3 py-2 text-dark-grey hover:text-espacio-red disabled:opacity-30 disabled:pointer-events-none"
            disabled={current === 1}
            onClick={() => onChange(current - 1)}
        >
            Prev
        </button>
        {pageNumbers(current, count).map((n, i) =>
            n === null ? (
                <span key={`gap-${i}`} className="px-1 text-light-grey">
                    …
                </span>
            ) : (
                <button
                    key={n}
                    className={`w-8 h-8 rounded-full tracking-normal transition-colors ${n === current ? "bg-espacio-red text-white" : "text-dark-grey hover:text-espacio-red"}`}
                    aria-current={n === current ? "page" : undefined}
                    onClick={() => onChange(n)}
                >
                    {n}
                </button>
            ),
        )}
        <button
            className="px-3 py-2 text-dark-grey hover:text-espacio-red disabled:opacity-30 disabled:pointer-events-none"
            disabled={current === count}
            onClick={() => onChange(current + 1)}
        >
            Next
        </button>
    </nav>
);

type ProductCatalogueProps = {
    title: string;
    products: ProductCard[];
    groups: FilterGroup[];
};

const ProductCatalogue = ({ title, products, groups }: ProductCatalogueProps) => {
    const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
    const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

    const [modalProduct, setModalProduct] = useState<ProductCard | null>(null);
    const [modalOpen, setModalOpen] = useState(false);

    const [paged, setPaged] = useState(true);
    const [page, setPage] = useState(1);
    const [shownCount, setShownCount] = useState(PAGE_SIZE);

    const sectionRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLUListElement>(null);
    const sentinelRef = useRef<HTMLDivElement>(null);
    const gridInView = useInView(gridRef, revealViewport);

    const visibleProducts =
        selectedTags.size === 0
            ? products
            : products.filter((p) =>
                  p.tags.some((tag) => selectedTags.has(tagKey(p.categorySlug, tag))),
              );

    // Products arrive newest first, so oldest first is the same list reversed.
    const sortedProducts = sortOrder === "desc" ? visibleProducts : [...visibleProducts].reverse();

    const pageCount = Math.max(1, Math.ceil(sortedProducts.length / PAGE_SIZE));
    const currentPage = Math.min(page, pageCount);
    const firstIndex = (currentPage - 1) * PAGE_SIZE;

    const shownProducts = paged
        ? sortedProducts.slice(firstIndex, firstIndex + PAGE_SIZE)
        : sortedProducts.slice(0, shownCount);
    const hasMore = !paged && shownCount < sortedProducts.length;

    useEffect(() => {
        const wide = window.matchMedia(PAGED_QUERY);
        const update = () => setPaged(wide.matches);

        update();
        wide.addEventListener("change", update);

        return () => wide.removeEventListener("change", update);
    }, []);

    // Phones: reveal the next batch as the end of the list comes near.
    useEffect(() => {
        const sentinel = sentinelRef.current;
        if (!sentinel) return;

        const observer = new IntersectionObserver(
            ([entry]) => entry.isIntersecting && setShownCount((count) => count + PAGE_SIZE),
            { rootMargin: "0px 0px 400px 0px" },
        );
        observer.observe(sentinel);

        return () => observer.disconnect();
    }, [hasMore, shownCount]);

    if (products.length === 0) return null;

    // Changing the filters or the sort starts again from the top of the list.
    const restart = () => {
        setPage(1);
        setShownCount(PAGE_SIZE);
    };

    const changeTags = (update: TagUpdate) => {
        setSelectedTags(update);
        restart();
    };

    const scrollToSection = () =>
        sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

    const goToPage = (next: number) => {
        setPage(next);

        const section = sectionRef.current;
        if (!section) return;

        // Bring the whole one-screen catalogue into view if any of it is cut off.
        const { top, bottom } = section.getBoundingClientRect();
        const navClearance = parseFloat(getComputedStyle(section).scrollMarginTop);
        if (top < navClearance - 1 || bottom > window.innerHeight) scrollToSection();
    };

    return (
        // From tablet up the catalogue fits one screen below the nav, unless the screen is very short.
        <section
            ref={sectionRef}
            data-up-stop
            className="flex flex-col gap-10 px-6 md:px-12 xl:px-24 2xl:px-36 scroll-mt-28 md:h-[max(calc(100svh-8.5rem),30rem)]"
            aria-label={title}
        >
            <motion.h1
                className="font-montserrat font-light text-3xl md:text-4xl tracking-wide"
                variants={SlideUp}
                initial="hidden"
                whileInView="visible"
                viewport={revealViewport}
            >
                {title}
            </motion.h1>
            <div className="flex flex-col md:flex-row items-start gap-8 md:gap-10 md:flex-1 md:min-h-0">
                {groups.length > 0 && (
                    <FilterColumn
                        groups={groups}
                        selectedTags={selectedTags}
                        onChange={changeTags}
                    />
                )}

                <div className="flex-1 w-full flex flex-col gap-6 md:self-stretch">
                    <div className="flex items-center justify-between pb-3 border-b border-light-grey/30 font-source-sans text-xs uppercase tracking-[0.2em]">
                        <p className="text-dark-grey" aria-live="polite">
                            {pageCount > 1 && (
                                <span className="hidden md:inline">
                                    {firstIndex + 1}–{firstIndex + shownProducts.length} of{" "}
                                </span>
                            )}
                            {sortedProducts.length}{" "}
                            {sortedProducts.length === 1 ? "product" : "products"}
                        </p>
                        <div className="flex items-center gap-2 text-dark-grey">
                            Sort by
                            <button
                                className="flex items-center gap-2 uppercase tracking-[0.2em] font-semibold text-espacio-black hover:text-espacio-red transition-colors"
                                aria-label={`Date, ${sortOrder === "desc" ? "newest" : "oldest"} first`}
                                onClick={() => {
                                    setSortOrder((order) => (order === "desc" ? "asc" : "desc"));
                                    restart();
                                }}
                            >
                                Date
                                <FontAwesomeIcon
                                    icon={
                                        sortOrder === "desc"
                                            ? faArrowDownWideShort
                                            : faArrowUpShortWide
                                    }
                                />
                            </button>
                        </div>
                    </div>

                    {/* Cards follow the grid's state, so they fade in together, and so do later ones. */}
                    <motion.ul
                        ref={gridRef}
                        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 content-start gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-6 md:flex-1 md:min-h-0 md:grid-rows-4 lg:grid-rows-3"
                        initial="hidden"
                        animate={gridInView ? "visible" : "hidden"}
                    >
                        <AnimatePresence mode="popLayout">
                            {shownProducts.map((product) => (
                                <motion.li
                                    key={product.id}
                                    className="md:min-h-0"
                                    layout
                                    variants={FadeIn}
                                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                                >
                                    <button
                                        type="button"
                                        className="group w-full flex flex-col gap-1 md:h-full text-left"
                                        aria-haspopup="dialog"
                                        onClick={() => {
                                            setModalProduct(product);
                                            setModalOpen(true);
                                        }}
                                    >
                                        {/* The name below labels the card, so the photo has no alt. */}
                                        <ProductImage
                                            src={product.image}
                                            alt=""
                                            position={product.imagePosition}
                                        />
                                        <span className="font-source-sans text-xs uppercase tracking-[0.2em] text-espacio-red">
                                            {product.category}
                                        </span>
                                        {/* One line from tablet up, so the photos in a row stay level. */}
                                        <span className="font-montserrat text-sm md:text-base font-light md:truncate">
                                            {product.name}
                                        </span>
                                    </button>
                                </motion.li>
                            ))}
                        </AnimatePresence>
                    </motion.ul>

                    {hasMore && <div ref={sentinelRef} aria-hidden className="h-px" />}
                    {pageCount > 1 && (
                        <Pagination current={currentPage} count={pageCount} onChange={goToPage} />
                    )}
                </div>
            </div>

            <ProductModal
                product={modalProduct}
                open={modalOpen}
                onClose={() => setModalOpen(false)}
            />
        </section>
    );
};

export default ProductCatalogue;

import { TagIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

// The site menu links to these five categories, so their slugs are locked.
const menuCategoryIds = new Set(
    ["desking", "panels", "seating", "storage", "custom"].map((slug) => `productCategory-${slug}`),
);

export const isMenuCategory = (id?: string) =>
    menuCategoryIds.has(id?.replace(/^drafts\./, "") ?? "");

export const productCategory = defineType({
    name: "productCategory",
    title: "Product Category",
    type: "document",
    icon: TagIcon,
    groups: [
        { name: "category", title: "Category", default: true },
        { name: "seo", title: "Search & sharing" },
    ],
    fields: [
        defineField({
            name: "title",
            title: "Title",
            type: "string",
            group: "category",
            description: "Also its label in the site menu and its page's heading.",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "slug",
            title: "Slug",
            type: "slug",
            group: "category",
            options: { source: "title" },
            description:
                "The page address, /products/<slug>. Locked for the five categories in the site menu.",
            readOnly: ({ document }) => isMenuCategory(document?._id),
            validation: (R) => R.required(),
        }),
        defineField({
            name: "image",
            title: "Image",
            type: "image",
            group: "category",
            options: { hotspot: true },
            fields: [
                { name: "alt", type: "string", title: "Alt text", validation: (R) => R.required() },
            ],
        }),
        defineField({
            name: "seo",
            title: "Search & sharing",
            type: "seo",
            group: "seo",
            description:
                "Leave empty for the standard text (“Shop Seating from Espacio Diseño…”) with the first product's photo.",
        }),
    ],
    preview: {
        select: { title: "title", media: "image" },
    },
});

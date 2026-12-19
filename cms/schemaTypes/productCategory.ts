import { TagIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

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
                "The page address, /products/<slug>. The site menu links to desking, panels, seating, storage and custom, so keep those as they are.",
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

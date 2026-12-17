import { defineField, defineType } from "sanity";

export const product = defineType({
    name: "product",
    title: "Product",
    type: "document",
    fields: [
        defineField({
            name: "name",
            title: "Name",
            type: "string",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "slug",
            title: "Slug",
            type: "slug",
            options: { source: "name" },
            validation: (R) => R.required(),
        }),
        defineField({
            name: "category",
            title: "Category",
            type: "reference",
            to: [{ type: "productCategory" }],
        }),
        defineField({
            name: "tags",
            title: "Tags",
            type: "array",
            of: [{ type: "string" }],
            options: { layout: "tags" },
            description:
                "Filters on the products page, listed under this product's category, e.g. Task, Executive.",
        }),
        defineField({
            name: "description",
            title: "Description",
            type: "text",
            rows: 4,
            description: "Shown with the full photo when someone opens this product.",
        }),
        defineField({
            name: "image",
            title: "Image",
            type: "image",
            options: { hotspot: true },
            fields: [
                { name: "alt", type: "string", title: "Alt text", validation: (R) => R.required() },
            ],
        }),
        defineField({
            name: "website",
            title: "Website",
            type: "url",
        }),
    ],
    preview: {
        select: { title: "name", subtitle: "category.title", media: "image" },
    },
});

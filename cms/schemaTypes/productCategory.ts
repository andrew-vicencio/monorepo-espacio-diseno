import { defineField, defineType } from "sanity";

export const productCategory = defineType({
    name: "productCategory",
    title: "Product Category",
    type: "document",
    fields: [
        defineField({
            name: "title",
            title: "Title",
            type: "string",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "slug",
            title: "Slug",
            type: "slug",
            options: { source: "title" },
            validation: (R) => R.required(),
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
    ],
    preview: {
        select: { title: "title", media: "image" },
    },
});

import { PackageIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";
import { TagsInput } from "../components/TagsInput";

export const product = defineType({
    name: "product",
    title: "Product",
    type: "document",
    icon: PackageIcon,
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
            description: "Its page and filters. Without one, it only shows on the Products page.",
        }),
        defineField({
            name: "tags",
            title: "Tags",
            type: "array",
            // Weak, so a tag can be deleted while products use it.
            of: [{ type: "reference", to: [{ type: "productTag" }], weak: true }],
            validation: (R) => R.unique(),
            components: { input: TagsInput },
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
            description: "Not shown on the site yet.",
        }),
    ],
    preview: {
        select: { title: "name", subtitle: "category.title", media: "image" },
    },
});

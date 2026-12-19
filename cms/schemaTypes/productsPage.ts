import { PackageIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const productsPage = defineType({
    name: "productsPage",
    title: "Products Page",
    type: "document",
    icon: PackageIcon,
    groups: [
        { name: "page", title: "Page", default: true },
        { name: "seo", title: "Search & sharing" },
    ],
    fields: [
        defineField({
            name: "title",
            title: "Heading above the products",
            type: "string",
            group: "page",
            description:
                "On the Products page; each category page shows its category's name instead. The Furniture heading above the category tiles is on the Home Page.",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "seo",
            title: "Search & sharing",
            type: "seo",
            group: "seo",
            description:
                "For the Products page. Each category's page has its own, on the category.",
            validation: (R) => R.required(),
        }),
    ],
    preview: {
        prepare: () => ({ title: "Products Page" }),
    },
});

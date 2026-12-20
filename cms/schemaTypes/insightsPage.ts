import { BookIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const insightsPage = defineType({
    name: "insightsPage",
    title: "Insights Page",
    type: "document",
    icon: BookIcon,
    groups: [
        { name: "page", title: "Page", default: true },
        { name: "articles", title: "Article pages" },
        { name: "seo", title: "Search & sharing" },
    ],
    fields: [
        defineField({
            name: "banner",
            title: "Banner image",
            type: "image",
            options: { hotspot: true },
            group: "page",
            description: "Behind the heading, darkened. Screen readers skip it.",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "title",
            title: "Page heading",
            type: "string",
            group: "page",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "articlePages",
            title: "Article pages",
            type: "object",
            group: "articles",
            description: "Each article's own text and SEO are set on its post.",
            fields: [
                defineField({
                    name: "backLabel",
                    title: "Link back to Insights",
                    type: "string",
                    description: "Shown above the article's title. An arrow is added before it.",
                    validation: (R) => R.required(),
                }),
                defineField({
                    name: "relatedHeading",
                    title: "Heading above related posts",
                    type: "string",
                    validation: (R) => R.required(),
                }),
            ],
            validation: (R) => R.required(),
        }),
        defineField({
            name: "seo",
            title: "Search & sharing",
            type: "seo",
            group: "seo",
            validation: (R) => R.required(),
        }),
    ],
    preview: {
        prepare: () => ({ title: "Insights Page" }),
    },
});

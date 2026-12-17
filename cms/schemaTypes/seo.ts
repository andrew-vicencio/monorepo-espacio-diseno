import { defineField, defineType } from "sanity";
import { altField } from "./fields";

export const seo = defineType({
    name: "seo",
    title: "Search & sharing",
    type: "object",
    fields: [
        defineField({
            name: "title",
            type: "string",
            description: "Browser tab and search results. “| Espacio Diseño” is added after it.",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "description",
            type: "text",
            rows: 3,
            validation: (R) => R.required(),
        }),
        defineField({
            name: "shareTitle",
            type: "string",
            description:
                "Title when shared on social media. Leave empty to use the title followed by “| Espacio Diseño”.",
        }),
        defineField({
            name: "shareDescription",
            type: "text",
            rows: 2,
            description: "Leave empty to use the description.",
        }),
        defineField({
            name: "shareImage",
            type: "image",
            description:
                "Shown when the page is shared. Leave empty to use the one in Site Settings.",
            fields: [altField],
        }),
    ],
});

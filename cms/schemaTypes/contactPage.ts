import { EnvelopeIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";
import { eyebrowField, requiredImage, titleField } from "./fields";

export const contactPage = defineType({
    name: "contactPage",
    title: "Contact Page",
    type: "document",
    icon: EnvelopeIcon,
    groups: [
        { name: "page", title: "Page", default: true },
        { name: "seo", title: "Search & sharing" },
    ],
    fields: [
        defineField({ ...eyebrowField, group: "page" }),
        defineField({ ...titleField, group: "page" }),
        defineField({
            name: "text",
            type: "text",
            rows: 3,
            group: "page",
            description:
                "Shown under the heading. The address and phone below it come from Site Settings, and the form's text from Site Settings → Contact form.",
        }),
        requiredImage("image", "Side photo", {
            group: "page",
            description: "Shown beside the form on large screens.",
        }),
        defineField({
            name: "quote",
            title: "Quote on the photo",
            type: "object",
            group: "page",
            fields: [
                defineField({
                    name: "text",
                    type: "string",
                    description: "Quote marks are added on the page.",
                    validation: (R) => R.required(),
                }),
                defineField({
                    name: "source",
                    title: "Who it's from",
                    type: "string",
                    description: "A dash is added before it.",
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
        prepare: () => ({ title: "Contact Page" }),
    },
});

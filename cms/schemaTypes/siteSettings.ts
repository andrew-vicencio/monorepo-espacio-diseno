import { CogIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { eyebrowField, requiredImage } from "./fields";

export const siteSettings = defineType({
    name: "siteSettings",
    type: "document",
    icon: CogIcon,
    groups: [
        { name: "contact", title: "Contact", default: true },
        { name: "footer", title: "Footer" },
        { name: "consultation", title: "Consultation banner" },
        { name: "search", title: "Search & sharing" },
    ],
    fields: [
        defineField({
            name: "address",
            type: "text",
            rows: 3,
            group: "contact",
            description: "One line per row. Also used for the footer map and the Contact page.",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "phone",
            type: "string",
            group: "contact",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "email",
            type: "string",
            group: "contact",
            validation: (R) => R.required().email(),
        }),
        defineField({
            name: "socialLinks",
            type: "array",
            group: "contact",
            description: "Icons in the footer, in this order.",
            of: [
                defineArrayMember({
                    name: "socialLink",
                    type: "object",
                    fields: [
                        defineField({
                            name: "platform",
                            type: "string",
                            options: {
                                list: [
                                    { title: "Instagram", value: "instagram" },
                                    { title: "Facebook", value: "facebook" },
                                    { title: "LinkedIn", value: "linkedin" },
                                    { title: "TikTok", value: "tiktok" },
                                    { title: "YouTube", value: "youtube" },
                                    { title: "X", value: "x" },
                                ],
                            },
                            validation: (R) => R.required(),
                        }),
                        defineField({
                            name: "url",
                            title: "Link",
                            type: "url",
                            description: "Leave empty to show the icon without a link.",
                        }),
                    ],
                    preview: { select: { title: "platform", subtitle: "url" } },
                }),
            ],
        }),
        defineField({
            name: "footerText",
            title: "Footer description",
            type: "text",
            rows: 3,
            group: "footer",
            description: "Shown under the logo.",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "footerTagline",
            type: "string",
            group: "footer",
            description: "Shown along the bottom, opposite the copyright line.",
        }),
        defineField({
            name: "consultation",
            title: "Consultation banner",
            type: "object",
            group: "consultation",
            description:
                "The red banner near the end of the Home, Services and article pages, and the form its button opens.",
            fields: [
                eyebrowField,
                defineField({
                    name: "heading",
                    type: "string",
                    validation: (R) => R.required(),
                }),
                defineField({ name: "text", type: "text", rows: 3 }),
                defineField({
                    name: "buttonLabel",
                    type: "string",
                    validation: (R) => R.required(),
                }),
                requiredImage("image", "Image"),
                defineField({
                    name: "formTitle",
                    title: "Form heading",
                    type: "string",
                    validation: (R) => R.required(),
                }),
                defineField({ name: "formText", title: "Form text", type: "text", rows: 2 }),
            ],
        }),
        defineField({
            name: "siteTitle",
            type: "string",
            group: "search",
            description: "Browser tab and search result title for pages without their own.",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "siteDescription",
            type: "text",
            rows: 3,
            group: "search",
            validation: (R) => R.required(),
        }),
        requiredImage("shareImage", "Share image", {
            group: "search",
            description: "Shown when a page is shared on social media.",
        }),
        defineField({
            name: "keywords",
            type: "array",
            group: "search",
            of: [defineArrayMember({ type: "string" })],
            options: { layout: "tags" },
        }),
    ],
    preview: { prepare: () => ({ title: "Site Settings" }) },
});

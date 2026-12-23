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
        { name: "contactForm", title: "Contact form" },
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
                            description: "Leave empty to hide the icon.",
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
            name: "contactForm",
            title: "Contact form",
            type: "object",
            group: "contactForm",
            description: "The form on the Contact page and in the consultation banner's pop-up.",
            fields: [
                defineField({
                    name: "buttonLabel",
                    title: "Send button",
                    type: "string",
                    validation: (R) => R.required(),
                }),
                defineField({
                    name: "referralOptions",
                    title: "“How did you hear about us?” options",
                    type: "array",
                    description: "Listed in this order, after “Select one...”.",
                    of: [defineArrayMember({ type: "string" })],
                    validation: (R) => R.required().min(1),
                }),
                defineField({
                    name: "thankYouHeading",
                    title: "Thank-you heading",
                    type: "string",
                    description: "Shown in place of the form once it's sent.",
                    validation: (R) => R.required(),
                }),
                defineField({
                    name: "thankYouText",
                    title: "Thank-you text",
                    type: "text",
                    rows: 2,
                }),
            ],
            validation: (R) => R.required(),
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
            name: "siteIcon",
            title: "Site icon",
            type: "image",
            group: "search",
            options: { accept: "image/png" },
            description:
                "The small logo in browser tabs, Google results and phone home screens. A square PNG, at least 512 × 512 pixels, with a solid background.",
            validation: (R) =>
                R.custom((value) => {
                    const [, width, height] = value?.asset?._ref.match(/-(\d+)x(\d+)-/) ?? [];
                    if (!width) return true;

                    return (
                        (width === height && Number(width) >= 512) ||
                        "Use a square image, at least 512 × 512 pixels."
                    );
                }),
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

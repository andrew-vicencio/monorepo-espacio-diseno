import { HomeIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { altField, eyebrowField, requiredImage, titleField } from "./fields";

const longHeading = defineField({
    name: "heading",
    type: "text",
    rows: 3,
    validation: (R) => R.required(),
});

const redButton = defineField({
    name: "primaryButton",
    title: "Red button",
    type: "pageLink",
    validation: (R) => R.required(),
});

export const homePage = defineType({
    name: "homePage",
    title: "Home Page",
    type: "document",
    icon: HomeIcon,
    groups: [
        { name: "hero", title: "Hero", default: true },
        { name: "sections", title: "Page sections" },
        { name: "seo", title: "Search & sharing" },
    ],
    fields: [
        defineField({
            name: "hero",
            type: "object",
            group: "hero",
            fields: [
                eyebrowField,
                defineField({
                    name: "heading",
                    type: "text",
                    rows: 2,
                    description: "Each line here is a line on the page.",
                    validation: (R) => R.required(),
                }),
                defineField({ name: "text", type: "text", rows: 3 }),
                redButton,
                defineField({
                    name: "secondaryButton",
                    title: "Outlined button",
                    type: "pageLink",
                }),
                defineField({
                    name: "videoUrl",
                    title: "Background video",
                    type: "url",
                    description: "Web address of the video file, ideally an .mp4.",
                    validation: (R) => R.required(),
                }),
                defineField({
                    name: "poster",
                    title: "Video still image",
                    type: "image",
                    description:
                        "Shown while the video loads, and to visitors who prefer less motion. Use the video's first frame.",
                }),
            ],
            validation: (R) => R.required(),
        }),
        defineField({
            name: "intro",
            title: "Why Espacio Diseño",
            type: "object",
            group: "sections",
            fields: [
                eyebrowField,
                longHeading,
                redButton,
                defineField({
                    name: "secondaryButton",
                    title: "Outlined button",
                    type: "pageLink",
                }),
            ],
            validation: (R) => R.required(),
        }),
        requiredImage("breakImage1", "Why Espacio Diseño image", {
            group: "sections",
            description: "Shown beside the section on large screens.",
        }),
        defineField({
            name: "servicesSection",
            title: "Our Services",
            type: "object",
            group: "sections",
            description:
                "The cards are the services marked “Highlight on Home page”, in their display order.",
            fields: [
                eyebrowField,
                titleField,
                defineField({
                    name: "allServices",
                    title: "Link to the Services page",
                    type: "object",
                    fields: [
                        defineField({
                            name: "label",
                            type: "string",
                            validation: (R) => R.required(),
                        }),
                        defineField({
                            name: "showAsCard",
                            title: "Show as the last card",
                            type: "boolean",
                            initialValue: false,
                            description:
                                "Takes the 5th card's place. When off, it's a link beside the heading.",
                        }),
                        defineField({
                            name: "cardText",
                            title: "Card text",
                            type: "string",
                            description: "Shown under the label on the card.",
                            hidden: ({ parent }) => !parent?.showAsCard,
                        }),
                    ],
                    validation: (R) => R.required(),
                }),
            ],
            validation: (R) => R.required(),
        }),
        defineField({
            name: "rendersSection",
            title: "3D renders",
            type: "object",
            group: "sections",
            fields: [eyebrowField, titleField],
            validation: (R) => R.required(),
        }),
        defineField({
            name: "renders",
            title: "3D render images",
            type: "array",
            group: "sections",
            description: "Shown in this order, in columns.",
            of: [defineArrayMember({ type: "image", fields: [altField] })],
            options: { layout: "grid" },
        }),
        defineField({
            name: "commitment",
            title: "Our Commitment",
            type: "object",
            group: "sections",
            fields: [
                eyebrowField,
                longHeading,
                defineField({
                    name: "button",
                    title: "Red button",
                    type: "pageLink",
                    validation: (R) => R.required(),
                }),
            ],
            validation: (R) => R.required(),
        }),
        requiredImage("breakImage2", "Our Commitment image", {
            group: "sections",
            description: "Shown beside the section on large screens.",
        }),
        defineField({
            name: "productsSection",
            title: "Furniture",
            type: "object",
            group: "sections",
            description: "Also heads the Products pages.",
            fields: [
                eyebrowField,
                titleField,
                defineField({
                    name: "link",
                    title: "Link to all products",
                    type: "pageLink",
                    validation: (R) => R.required(),
                }),
            ],
            validation: (R) => R.required(),
        }),
        defineField({
            name: "productsTagline",
            title: "Furniture tagline",
            type: "text",
            rows: 3,
            group: "sections",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "clientsSection",
            title: "Our Clients",
            type: "object",
            group: "sections",
            description: "The logos are the Clients documents.",
            fields: [eyebrowField, titleField],
            validation: (R) => R.required(),
        }),
        defineField({
            name: "testimonialsSection",
            title: "Testimonials",
            type: "object",
            group: "sections",
            description: "The quotes are the Client Testimonials documents.",
            fields: [eyebrowField, titleField],
            validation: (R) => R.required(),
        }),
        defineField({
            name: "closingStatement",
            type: "text",
            rows: 4,
            group: "sections",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "seo",
            title: "Search & sharing",
            type: "seo",
            group: "seo",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "ctaImage",
            title: "CTA banner image (moved)",
            type: "image",
            deprecated: { reason: "Now set in Site Settings → Consultation banner." },
            readOnly: true,
            hidden: ({ value }) => value === undefined,
            options: { hotspot: true },
            fields: [
                { name: "alt", type: "string", title: "Alt text", validation: (R) => R.required() },
            ],
        }),
    ],
    preview: {
        prepare: () => ({ title: "Home Page" }),
    },
});

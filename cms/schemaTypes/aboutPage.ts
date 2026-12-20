import { InfoOutlineIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { altField, requiredImage, titleField } from "./fields";

const requiredText = defineField({
    name: "text",
    type: "simpleText",
    validation: (R) => R.required(),
});

export const aboutPage = defineType({
    name: "aboutPage",
    title: "About Page",
    type: "document",
    icon: InfoOutlineIcon,
    groups: [
        { name: "top", title: "Top of page", default: true },
        { name: "story", title: "Story & values" },
        { name: "careers", title: "Careers band" },
        { name: "community", title: "Community" },
        { name: "affiliations", title: "Affiliations" },
        { name: "seo", title: "Search & sharing" },
    ],
    fields: [
        requiredImage("banner", "Banner image", { group: "top" }),
        defineField({
            name: "title",
            title: "Page heading",
            type: "string",
            group: "top",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "tagline",
            type: "object",
            group: "top",
            fields: [
                defineField({
                    name: "heading",
                    type: "text",
                    rows: 2,
                    description:
                        "Each line here is a line on small screens. On large screens it's one line.",
                    validation: (R) => R.required(),
                }),
                defineField({ name: "text", type: "string" }),
            ],
            validation: (R) => R.required(),
        }),
        requiredImage("storyImage", "Story photo", { group: "story" }),
        defineField({
            name: "story",
            type: "simpleText",
            group: "story",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "values",
            title: "Company values",
            type: "object",
            group: "story",
            fields: [
                titleField,
                defineField({
                    name: "items",
                    title: "Values",
                    type: "array",
                    description: "With an odd number of values, the last one sits alone, centred.",
                    of: [
                        defineArrayMember({
                            name: "value",
                            type: "object",
                            fields: [
                                defineField({
                                    name: "title",
                                    title: "Value",
                                    type: "string",
                                    validation: (R) => R.required(),
                                }),
                                defineField({ name: "description", type: "text", rows: 2 }),
                            ],
                            preview: { select: { title: "title", subtitle: "description" } },
                        }),
                    ],
                    validation: (R) => R.required().min(1),
                }),
            ],
            validation: (R) => R.required(),
        }),
        defineField({
            name: "careersBand",
            title: "Careers band",
            type: "object",
            group: "careers",
            fields: [
                defineField({
                    name: "heading",
                    type: "text",
                    rows: 2,
                    description: "Each line here is a line on the page.",
                    validation: (R) => R.required(),
                }),
                defineField({
                    name: "button",
                    title: "Red button",
                    type: "pageLink",
                    validation: (R) => R.required(),
                }),
            ],
            validation: (R) => R.required(),
        }),
        requiredImage("communityImage", "Community photo", { group: "community" }),
        defineField({
            name: "community",
            title: "Community Engagement",
            type: "object",
            group: "community",
            fields: [titleField, requiredText],
            validation: (R) => R.required(),
        }),
        defineField({
            name: "events",
            title: "Event photos",
            type: "array",
            group: "community",
            description: "The sideways-scrolling row of photos, in this order.",
            of: [
                defineArrayMember({
                    type: "image",
                    options: { hotspot: true },
                    fields: [
                        altField,
                        defineField({
                            name: "name",
                            title: "Event name",
                            type: "string",
                            description: "Shown on the photo. Leave empty for none.",
                        }),
                    ],
                }),
            ],
            options: { layout: "grid" },
        }),
        defineField({
            name: "engagements",
            title: "Featured engagements",
            type: "array",
            group: "community",
            description: "The photos switch sides from one engagement to the next.",
            of: [
                defineArrayMember({
                    name: "engagement",
                    type: "object",
                    fields: [
                        titleField,
                        requiredText,
                        defineField({
                            name: "photos",
                            type: "array",
                            description: "More than one photo becomes a slideshow.",
                            of: [
                                defineArrayMember({
                                    type: "image",
                                    options: { hotspot: true },
                                    fields: [altField],
                                }),
                            ],
                            options: { layout: "grid" },
                            validation: (R) => R.required().min(1),
                        }),
                    ],
                    preview: { select: { title: "title", media: "photos.0" } },
                }),
            ],
        }),
        defineField({
            name: "decorativeImage",
            title: "Decorative strip",
            type: "image",
            options: { hotspot: true },
            group: "affiliations",
            description: "The wide photo above Affiliations. Screen readers skip it.",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "affiliations",
            type: "object",
            group: "affiliations",
            fields: [
                titleField,
                defineField({
                    name: "items",
                    title: "Affiliations",
                    type: "array",
                    of: [
                        defineArrayMember({
                            name: "affiliation",
                            type: "object",
                            fields: [
                                defineField({
                                    name: "name",
                                    type: "string",
                                    validation: (R) => R.required(),
                                }),
                                defineField({
                                    name: "logo",
                                    type: "image",
                                    description: "Its alt text is the name followed by “logo”.",
                                    validation: (R) => R.required(),
                                }),
                                defineField({ name: "description", type: "text", rows: 3 }),
                            ],
                            preview: { select: { title: "name", media: "logo" } },
                        }),
                    ],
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
        prepare: () => ({ title: "About Page" }),
    },
});

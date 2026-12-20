import { UsersIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { titleField } from "./fields";
import { quoteField } from "./testimonial";

const titledItem = (name: string, title: string, extraFields: ReturnType<typeof defineField>[]) =>
    defineArrayMember({
        name,
        title,
        type: "object",
        fields: [
            defineField({
                name: "title",
                title,
                type: "string",
                validation: (R) => R.required(),
            }),
            ...extraFields,
        ],
    });

export const careersPage = defineType({
    name: "careersPage",
    title: "Careers Page",
    type: "document",
    icon: UsersIcon,
    groups: [
        { name: "top", title: "Top of page", default: true },
        { name: "team", title: "Team testimonials" },
        { name: "culture", title: "Culture" },
        { name: "benefits", title: "Benefits" },
        { name: "positions", title: "Open positions" },
        { name: "seo", title: "Search & sharing" },
    ],
    fields: [
        defineField({
            name: "title",
            title: "Page heading",
            type: "string",
            group: "top",
            description: "The company values under it come from the About Page.",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "heroImage",
            title: "Banner photo",
            type: "image",
            options: { hotspot: true },
            group: "top",
            description: "Behind the heading, darkened. Screen readers skip it.",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "team",
            title: "Team testimonials",
            type: "object",
            group: "team",
            fields: [
                titleField,
                defineField({
                    name: "items",
                    title: "Testimonials",
                    type: "array",
                    description: "Shown one at a time, in this order.",
                    of: [
                        defineArrayMember({
                            name: "teamTestimonial",
                            title: "Testimonial",
                            type: "object",
                            fields: [
                                defineField({
                                    name: "name",
                                    type: "string",
                                    validation: (R) => R.required(),
                                }),
                                defineField({ name: "position", type: "string" }),
                                defineField({
                                    name: "photo",
                                    type: "image",
                                    options: { hotspot: true },
                                    description:
                                        "Shown in a circle next to the name; without one, their initials show.",
                                }),
                                quoteField,
                            ],
                            preview: {
                                select: { title: "name", subtitle: "position", media: "photo" },
                            },
                        }),
                    ],
                    validation: (R) => R.required().min(1),
                }),
            ],
            validation: (R) => R.required(),
        }),
        defineField({
            name: "culture",
            title: "Our Culture",
            type: "object",
            group: "culture",
            fields: [
                titleField,
                defineField({ name: "intro", type: "text", rows: 4 }),
                defineField({
                    name: "items",
                    title: "Culture points",
                    type: "array",
                    of: [
                        titledItem("culturePoint", "Culture point", [
                            defineField({ name: "description", type: "text", rows: 3 }),
                        ]),
                    ],
                    validation: (R) => R.required().min(1),
                }),
            ],
            validation: (R) => R.required(),
        }),
        defineField({
            name: "benefits",
            title: "Benefits",
            type: "object",
            group: "benefits",
            fields: [
                titleField,
                defineField({ name: "intro", type: "simpleText" }),
                defineField({
                    name: "items",
                    title: "Benefits",
                    type: "array",
                    of: [
                        titledItem("benefit", "Benefit", [
                            defineField({
                                name: "details",
                                title: "Details",
                                type: "array",
                                description: "Shown as a bulleted list under the benefit.",
                                of: [defineArrayMember({ type: "string" })],
                            }),
                        ]),
                    ],
                    validation: (R) => R.required().min(1),
                }),
            ],
            validation: (R) => R.required(),
        }),
        defineField({
            name: "joinBand",
            title: "Green band",
            type: "object",
            group: "positions",
            description: "Above the benefits. Its button scrolls down to the open positions.",
            fields: [
                defineField({
                    name: "heading",
                    type: "text",
                    rows: 2,
                    description: "Each line here is a line on the page.",
                    validation: (R) => R.required(),
                }),
                defineField({
                    name: "buttonLabel",
                    title: "Button",
                    type: "string",
                    validation: (R) => R.required(),
                }),
            ],
            validation: (R) => R.required(),
        }),
        defineField({
            name: "positions",
            title: "Open positions",
            type: "object",
            group: "positions",
            fields: [
                titleField,
                defineField({
                    name: "jobs",
                    title: "Jobs",
                    type: "array",
                    of: [
                        defineArrayMember({
                            name: "job",
                            type: "object",
                            fields: [
                                defineField({
                                    name: "title",
                                    title: "Job title",
                                    type: "string",
                                    validation: (R) => R.required(),
                                }),
                                defineField({ name: "department", type: "string" }),
                                defineField({
                                    name: "url",
                                    title: "Job listing",
                                    type: "url",
                                    description:
                                        'The full address of the job post. LinkedIn, JobStreet and Indeed links are labelled "View on LinkedIn" and so on; others, "View job".',
                                    validation: (R) =>
                                        R.required().uri({ scheme: ["http", "https"] }),
                                }),
                            ],
                            preview: { select: { title: "title", subtitle: "department" } },
                        }),
                    ],
                }),
                defineField({
                    name: "emptyText",
                    title: "Message when there are no jobs",
                    type: "string",
                    description:
                        "The email address from Site Settings follows it as a link, then a full stop.",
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
    preview: { prepare: () => ({ title: "Careers Page" }) },
});

import { CommentIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const quoteField = defineField({
    name: "quote",
    title: "Quote",
    type: "text",
    rows: 6,
    description: "Leave a blank line between paragraphs.",
    validation: (R) => R.required(),
});

// Client testimonials, shown on the Home page. Team testimonials are on the Careers Page.
export const testimonial = defineType({
    name: "testimonial",
    title: "Client Testimonial",
    type: "document",
    icon: CommentIcon,
    fields: [
        defineField({
            name: "name",
            title: "Name",
            type: "string",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "position",
            title: "Position",
            type: "string",
        }),
        defineField({
            name: "company",
            title: "Company",
            type: "string",
        }),
        quoteField,
        defineField({
            name: "photo",
            title: "Photo",
            type: "image",
            description: "Shown in a circle next to the name; without one, their initials show.",
            options: { hotspot: true },
        }),
        defineField({
            name: "order",
            title: "Display order",
            type: "number",
            description: "The Home page shows every testimonial, lowest number first.",
        }),
    ],
    orderings: [
        {
            title: "Display order",
            name: "orderAsc",
            by: [
                { field: "order", direction: "asc" },
                { field: "_createdAt", direction: "asc" },
            ],
        },
    ],
    preview: {
        select: { title: "name", subtitle: "company", media: "photo" },
    },
});

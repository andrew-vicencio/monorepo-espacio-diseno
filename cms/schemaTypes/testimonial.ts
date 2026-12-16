import { defineField, defineType } from "sanity";

export const testimonial = defineType({
    name: "testimonial",
    title: "Testimonial",
    type: "document",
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
        defineField({
            name: "quote",
            title: "Quote",
            type: "text",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "photo",
            title: "Photo",
            type: "image",
            options: { hotspot: true },
        }),
    ],
    preview: {
        select: { title: "name", subtitle: "company", media: "photo" },
    },
});

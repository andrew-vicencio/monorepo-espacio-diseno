import { defineField } from "sanity";

export const hrefField = (required = false) =>
    defineField({
        name: "href",
        type: "url",
        title: "Link",
        description: "A page on this site, like /products/desking, or a full web address.",
        validation: (R) =>
            (required ? R.required() : R).uri({
                allowRelative: true,
                scheme: ["http", "https", "mailto", "tel"],
            }),
    });

export const altField = defineField({
    name: "alt",
    title: "Alt text",
    type: "string",
    validation: (R) => R.required(),
});

export const requiredImage = (
    name: string,
    title: string,
    { group, description }: { group?: string; description?: string } = {},
) =>
    defineField({
        name,
        title,
        description,
        group,
        type: "image",
        options: { hotspot: true },
        fields: [altField],
        validation: (R) => R.required(),
    });

export const eyebrowField = defineField({
    name: "eyebrow",
    title: "Small heading",
    type: "string",
});

export const titleField = defineField({
    name: "title",
    title: "Heading",
    type: "string",
    validation: (R) => R.required(),
});

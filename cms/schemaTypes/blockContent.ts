import { defineArrayMember, defineField, defineType } from "sanity";

// Site paths like /products/desking, or full web addresses.
const hrefField = (required = false) =>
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

const marks = {
    decorators: [
        { title: "Bold", value: "strong" },
        { title: "Italic", value: "em" },
    ],
    annotations: [
        {
            name: "link",
            type: "object",
            title: "Link",
            fields: [hrefField()],
        },
    ],
};

const sizeField = defineField({
    name: "size",
    title: "Size",
    type: "string",
    options: {
        list: [
            { title: "Text width", value: "column" },
            { title: "Wide", value: "wide" },
            { title: "Full screen width", value: "full" },
        ],
        layout: "radio",
        direction: "horizontal",
    },
    initialValue: "column",
});

const altField = defineField({
    name: "alt",
    type: "string",
    title: "Alt text",
    validation: (R) => R.required(),
});

export const blockContent = defineType({
    name: "blockContent",
    type: "array",
    of: [
        defineArrayMember({
            type: "block",
            styles: [
                { title: "Normal", value: "normal" },
                { title: "H2", value: "h2" },
                { title: "H3", value: "h3" },
                { title: "Quote", value: "blockquote" },
            ],
            marks,
        }),
        defineArrayMember({
            name: "imageBlock",
            type: "image",
            title: "Image",
            options: { hotspot: true },
            fields: [altField, { name: "caption", type: "string", title: "Caption" }, sizeField],
        }),
        defineArrayMember({
            name: "galleryBlock",
            type: "object",
            title: "Gallery",
            fields: [
                {
                    name: "images",
                    type: "array",
                    title: "Images",
                    of: [
                        {
                            type: "image",
                            options: { hotspot: true },
                            fields: [{ name: "alt", type: "string", title: "Alt text" }],
                        },
                    ],
                },
                sizeField,
            ],
            preview: {
                select: { images: "images" },
                prepare: ({ images }: { images?: unknown[] }) => ({
                    title: `Gallery (${images?.length ?? 0} images)`,
                }),
            },
        }),
        defineArrayMember({
            name: "calloutBlock",
            type: "object",
            title: "Callout box",
            fields: [
                { name: "title", type: "string", title: "Title" },
                {
                    name: "text",
                    type: "text",
                    title: "Text",
                    rows: 3,
                    validation: (R) => R.required(),
                },
            ],
            preview: {
                select: { title: "title", text: "text" },
                prepare: ({ title, text }: { title?: string; text?: string }) => ({
                    title: title || "Callout box",
                    subtitle: text,
                }),
            },
        }),
        defineArrayMember({
            name: "imageTextBlock",
            type: "object",
            title: "Image beside text",
            fields: [
                {
                    name: "image",
                    type: "image",
                    title: "Image",
                    options: { hotspot: true },
                    fields: [altField],
                    validation: (R) => R.required(),
                },
                {
                    name: "imageSide",
                    type: "string",
                    title: "Image side",
                    options: {
                        list: [
                            { title: "Left", value: "left" },
                            { title: "Right", value: "right" },
                        ],
                        layout: "radio",
                        direction: "horizontal",
                    },
                    initialValue: "left",
                },
                {
                    name: "text",
                    type: "array",
                    title: "Text",
                    of: [
                        {
                            type: "block",
                            styles: [
                                { title: "Normal", value: "normal" },
                                { title: "H3", value: "h3" },
                            ],
                            marks,
                        },
                    ],
                    validation: (R) => R.required(),
                },
            ],
            preview: {
                select: { media: "image", side: "imageSide" },
                prepare: ({ media, side }) => ({
                    title: "Image beside text",
                    subtitle: `Image on the ${side ?? "left"}`,
                    media,
                }),
            },
        }),
        defineArrayMember({
            name: "buttonBlock",
            type: "object",
            title: "Button link",
            fields: [
                {
                    name: "label",
                    type: "string",
                    title: "Label",
                    validation: (R) => R.required(),
                },
                hrefField(true),
            ],
            preview: { select: { title: "label", subtitle: "href" } },
        }),
    ],
});

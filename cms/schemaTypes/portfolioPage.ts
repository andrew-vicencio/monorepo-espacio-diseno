import { ImagesIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const portfolioPage = defineType({
    name: "portfolioPage",
    title: "Portfolio Page",
    type: "document",
    icon: ImagesIcon,
    groups: [
        { name: "top", title: "Top of page", default: true },
        { name: "projects", title: "Projects" },
        { name: "seo", title: "Search & sharing" },
    ],
    fields: [
        defineField({
            name: "title",
            title: "Page heading",
            type: "string",
            group: "top",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "heroImage",
            title: "Background photo",
            type: "image",
            options: { hotspot: true },
            group: "top",
            description: "Behind the heading, darkened. Screen readers skip it.",
            validation: (R) => R.required(),
        }),
        defineField({ name: "intro", type: "simpleText", group: "top" }),
        defineField({
            name: "featuredHeading",
            title: "Featured projects heading",
            type: "string",
            group: "projects",
            description:
                "The projects themselves are under Editorial → Projects. Featured ones come first, with their text; the rest make up the gallery.",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "galleryHeading",
            title: "Gallery heading",
            type: "string",
            group: "projects",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "emptyText",
            title: "Message when there are no projects",
            type: "string",
            group: "projects",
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
        prepare: () => ({ title: "Portfolio Page" }),
    },
});

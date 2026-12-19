import { CaseIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { advantageIconMedia, IconPicker } from "../components/IconPicker";
import { findAdvantageIcon, solidIcon } from "./advantageIcons";
import { titleField } from "./fields";

export const servicesPage = defineType({
    name: "servicesPage",
    title: "Services Page",
    type: "document",
    icon: CaseIcon,
    groups: [
        { name: "top", title: "Top of page", default: true },
        { name: "advantages", title: "Advantages" },
        { name: "services", title: "Services list" },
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
            name: "advantages",
            type: "object",
            group: "advantages",
            fields: [
                titleField,
                defineField({ name: "intro", type: "text", rows: 3 }),
                defineField({
                    name: "items",
                    title: "Advantages",
                    type: "array",
                    description: "Four to a row on large screens.",
                    of: [
                        defineArrayMember({
                            name: "advantage",
                            title: "Advantage",
                            type: "object",
                            fields: [
                                defineField({
                                    name: "icon",
                                    type: "string",
                                    components: { input: IconPicker },
                                    validation: (R) =>
                                        R.required().custom((name?: string) =>
                                            !name || solidIcon(name)
                                                ? true
                                                : `Font Awesome has no free solid icon called “${name}”.`,
                                        ),
                                }),
                                defineField({
                                    name: "title",
                                    type: "string",
                                    validation: (R) => R.required(),
                                }),
                                defineField({ name: "description", type: "text", rows: 3 }),
                            ],
                            preview: {
                                select: { title: "title", icon: "icon" },
                                prepare: ({ title, icon }) => ({
                                    title,
                                    subtitle: findAdvantageIcon(icon)?.title ?? icon,
                                    media: advantageIconMedia(icon),
                                }),
                            },
                        }),
                    ],
                }),
            ],
            validation: (R) => R.required(),
        }),
        defineField({
            name: "servicesHeading",
            title: "Heading above the services",
            type: "string",
            group: "services",
            description: "The services themselves are under Catalogue → Services.",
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
        prepare: () => ({ title: "Services Page" }),
    },
});

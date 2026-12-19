import { WarningOutlineIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const notFoundPage = defineType({
    name: "notFoundPage",
    title: "Page Not Found",
    type: "document",
    icon: WarningOutlineIcon,
    description: "Shown when someone opens an address that doesn't exist on the site.",
    fields: [
        defineField({
            name: "title",
            title: "Heading",
            type: "string",
            validation: (R) => R.required(),
        }),
        defineField({ name: "text", type: "text", rows: 2 }),
        defineField({
            name: "buttonLabel",
            title: "Button",
            type: "string",
            description: "The red button, which goes to the Home page.",
            validation: (R) => R.required(),
        }),
    ],
    preview: {
        prepare: () => ({ title: "Page Not Found" }),
    },
});

import { TagsIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const productTag = defineType({
    name: "productTag",
    title: "Tag",
    type: "document",
    icon: TagsIcon,
    fields: [
        defineField({
            name: "title",
            title: "Name",
            type: "string",
            description: "A filter on the products page, e.g. Task, Executive.",
            validation: (R) => R.required(),
        }),
    ],
});

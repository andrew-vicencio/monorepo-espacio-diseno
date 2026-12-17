import { LinkIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";
import { hrefField } from "./fields";

export const pageLink = defineType({
    name: "pageLink",
    title: "Link",
    type: "object",
    icon: LinkIcon,
    fields: [
        defineField({ name: "label", type: "string", validation: (R) => R.required() }),
        hrefField(true),
    ],
    preview: {
        select: { title: "label", subtitle: "href" },
    },
});

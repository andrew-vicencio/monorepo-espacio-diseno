import { defineField, defineType } from "sanity";
import { altField } from "./fields";

// The Home page has room for 5 cards, one of which can be the link to the Services page.
const HOME_SLOTS_QUERY = `{
    "others": count(*[_type == "service" && showOnHome && !(_id in path("drafts.**")) && _id != $id]),
    "slots": select(*[_id == "homePage"][0].servicesSection.allServices.showAsCard => 4, 5)
}`;

export const service = defineType({
    name: "service",
    title: "Service",
    type: "document",
    fields: [
        defineField({
            name: "title",
            title: "Title",
            type: "string",
            validation: (R) => R.required(),
        }),
        defineField({
            name: "description",
            title: "Description",
            type: "array",
            of: [{ type: "text" }],
            description: "Each item is a separate paragraph.",
        }),
        defineField({
            name: "image",
            title: "Image",
            type: "image",
            options: { hotspot: true },
            fields: [
                { name: "alt", type: "string", title: "Alt text", validation: (R) => R.required() },
            ],
        }),
        defineField({
            name: "order",
            title: "Display order",
            type: "number",
            initialValue: 0,
        }),
        defineField({
            name: "showOnHome",
            title: "Highlight on Home page",
            type: "boolean",
            initialValue: false,
            description:
                "The Home page shows highlighted services in display order: 5 of them, or 4 when it ends with a card linking to the Services page.",
            validation: (R) =>
                R.custom(async (show, { document, getClient }) => {
                    if (!show || !document) return true;

                    const id = document._id.replace(/^drafts\./, "");
                    const { others, slots } = await getClient({ apiVersion: "2024-11-13" }).fetch(
                        HOME_SLOTS_QUERY,
                        { id },
                    );

                    return (
                        others < slots ||
                        `Only ${slots} services fit on the Home page, and ${others} others are already highlighted, so this one won't show.`
                    );
                }).warning(),
        }),
        defineField({
            name: "homeImage",
            title: "Home page image",
            type: "image",
            options: { hotspot: true },
            description: "Tall image for the Home page card. Leave empty to use the image above.",
            fields: [
                {
                    ...altField,
                    description:
                        "Describe what the photo shows; the card's title already names the service.",
                },
            ],
            hidden: ({ document }) => !document?.showOnHome,
        }),
    ],
    preview: {
        select: { title: "title", media: "image", showOnHome: "showOnHome" },
        prepare: ({ title, media, showOnHome }) => ({
            title,
            media,
            subtitle: showOnHome ? "On Home page" : undefined,
        }),
    },
});

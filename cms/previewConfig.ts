import {
    defineDocuments,
    defineLocations,
    type PresentationPluginOptions,
} from "sanity/presentation";

const siteUrl = process.env.SANITY_STUDIO_PREVIEW_URL || "http://localhost:3000";

export const presentationOptions: PresentationPluginOptions = {
    title: "Preview",
    previewUrl: `${siteUrl}/preview/about-us/`,
    resolve: {
        mainDocuments: defineDocuments([{ route: "/preview/about-us", type: "aboutPage" }]),
        locations: {
            aboutPage: defineLocations({
                locations: [{ title: "About page", href: "/preview/about-us/" }],
            }),
        },
    },
};

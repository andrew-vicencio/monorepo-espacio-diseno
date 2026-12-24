import { createQueryStore } from "@sanity/react-loader";
import { client } from "./sanity";

// Fields the site compares or looks up, which the hidden characters would break.
const unmarkedFields = new Set(["tags", "size", "imageSide"]);

// Studio runs these queries with the editor's login, so previews never need a token.
export const previewClient = client.withConfig({
    perspective: "drafts",
    token: undefined,
    // Hidden characters in the text tell Studio which field to open when it's clicked.
    stega: {
        enabled: true,
        studioUrl: "/",
        filter: (field) =>
            field.sourceDocument._type !== "productTag" &&
            !field.sourcePath.some((key) => unmarkedFields.has(String(key))) &&
            field.filterDefault(field),
    },
});

export const { useLiveMode, useQuery } = createQueryStore({ client: previewClient, ssr: false });

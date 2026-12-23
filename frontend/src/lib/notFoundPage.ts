import { cache } from "react";
import defaults from "@/content/notFoundPage.json";
import { client } from "./sanity";

export type NotFoundPage = { title: string; text?: string; buttonLabel: string };

export const NOT_FOUND_PAGE_QUERY = `*[_id == "notFoundPage"][0]{ title, text, buttonLabel }`;

// Today's content stands in until the Page Not Found document has its text.
export function toNotFoundPage(doc: NotFoundPage | null): NotFoundPage {
    return doc ?? defaults;
}

export const getNotFoundPage = cache(async () => {
    const doc: NotFoundPage | null = await client.fetch(NOT_FOUND_PAGE_QUERY);

    return toNotFoundPage(doc?.title ? doc : null);
});

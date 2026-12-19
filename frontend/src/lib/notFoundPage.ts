import { cache } from "react";
import defaults from "@/content/notFoundPage.json";
import { client } from "./sanity";

export type NotFoundPage = { title: string; text?: string; buttonLabel: string };

const NOT_FOUND_PAGE_QUERY = `*[_id == "notFoundPage"][0]{ title, text, buttonLabel }`;

// Today's content stands in until the Page Not Found document has its text.
export const getNotFoundPage = cache(async (): Promise<NotFoundPage> => {
    const doc: NotFoundPage | null = await client.fetch(NOT_FOUND_PAGE_QUERY);
    return doc?.title ? doc : defaults;
});

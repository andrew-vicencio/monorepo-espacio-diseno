import type { Metadata } from "next";
import { getNotFoundPage } from "@/lib/notFoundPage";
import NotFoundView from "./NotFoundView";

// No canonical: the layout's points at the home page.
export async function generateMetadata(): Promise<Metadata> {
    return { title: (await getNotFoundPage()).title, alternates: { canonical: null } };
}

export default async function NotFound() {
    return <NotFoundView content={await getNotFoundPage()} />;
}

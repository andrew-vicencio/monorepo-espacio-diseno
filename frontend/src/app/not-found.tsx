import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getNotFoundPage } from "@/lib/notFoundPage";

// No canonical: the layout's points at the home page.
export async function generateMetadata(): Promise<Metadata> {
    return { title: (await getNotFoundPage()).title, alternates: { canonical: null } };
}

export default async function NotFound() {
    const { title, text, buttonLabel } = await getNotFoundPage();

    return (
        <div className="flex flex-col items-start gap-6 px-6 md:px-12 xl:px-24 2xl:px-36 py-16 lg:py-24">
            <h1 className="font-montserrat text-4xl md:text-5xl font-light leading-tight">
                {title}
            </h1>
            {text && (
                <p className="font-source-sans text-dark-grey leading-7 tracking-wide lg:text-lg">
                    {text}
                </p>
            )}
            <Link
                href="/"
                className="mt-2 inline-block font-source-sans font-semibold uppercase tracking-wider text-sm text-white bg-espacio-red border-2 border-espacio-red rounded-md px-6 py-3 hover:bg-background hover:text-espacio-red transition-colors duration-200"
            >
                {buttonLabel}
            </Link>
        </div>
    );
}

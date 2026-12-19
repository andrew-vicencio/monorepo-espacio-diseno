import * as React from "react";
import Link from "next/link";

export default function NotFound() {
    return (
        <main className="flex flex-col items-start gap-6 px-6 md:px-12 xl:px-24 2xl:px-36 py-16 lg:py-24">
            <h1 className="font-montserrat text-4xl md:text-5xl font-light leading-tight">
                Page not found
            </h1>
            <p className="font-source-sans text-dark-grey leading-7 tracking-wide lg:text-lg">
                Sorry, we couldn&apos;t find what you were looking for.
            </p>
            <Link
                href="/"
                className="mt-2 inline-block font-source-sans font-semibold uppercase tracking-wider text-sm text-white bg-espacio-red border-2 border-espacio-red rounded-md px-6 py-3 hover:bg-white hover:text-espacio-red transition-colors duration-200"
            >
                Go home
            </Link>
        </main>
    );
}

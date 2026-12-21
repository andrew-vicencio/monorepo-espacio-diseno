import type { Metadata } from "next";
import React from "react";
import ContactForm from "@/components/General/contact-form/index";
import { getSiteSettings } from "@/lib/siteSettings";
import { getContactPage } from "@/lib/contactPage";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
    return pageMetadata((await getContactPage()).seo, "/contact-us");
}

export default async function ContactPage() {
    const [{ addressLines, phone }, content] = await Promise.all([
        getSiteSettings(),
        getContactPage(),
    ]);

    return (
        <div className="min-h-screen flex flex-col lg:flex-row">
            {/* Form side */}
            <div className="flex-1 flex flex-col justify-center px-6 py-16 md:px-12 lg:px-20 xl:px-28 bg-white">
                <div className="max-w-xl w-full mx-auto lg:mx-0 flex flex-col gap-10">
                    <div className="flex flex-col gap-4">
                        {content.eyebrow && (
                            <p className="font-source-sans text-espacio-red uppercase tracking-[0.2em] text-sm font-semibold">
                                {content.eyebrow}
                            </p>
                        )}
                        <h1 className="font-montserrat text-4xl md:text-5xl font-light leading-tight">
                            {content.title}
                        </h1>
                        {content.text && (
                            <p className="font-source-sans leading-7 font-light tracking-wide text-dark-grey text-lg">
                                {content.text}
                            </p>
                        )}
                    </div>

                    {/* Contact details */}
                    <div className="flex flex-col gap-3 text-dark-grey font-source-sans text-sm">
                        <div className="flex items-start gap-3">
                            <span aria-hidden className="text-espacio-red mt-0.5">
                                📍
                            </span>
                            <span>{addressLines.join(" ")}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span aria-hidden className="text-espacio-red">
                                📞
                            </span>
                            <a
                                href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                                className="text-black underline decoration-espacio-green decoration-2 underline-offset-4 hover:text-dark-grey"
                            >
                                {phone}
                            </a>
                        </div>
                    </div>

                    <ContactForm
                        primary
                        className="border border-slate-200 focus:border-espacio-green text-black rounded-md"
                    />
                </div>
            </div>

            {/* Image side */}
            <div className="hidden lg:block relative w-[45%] flex-shrink-0">
                <img
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    style={{ objectPosition: content.image.position }}
                    src={content.image.src}
                    alt={content.image.alt}
                />
                {/* Overlay with brand message */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0) 100%)",
                    }}
                />
                <div className="absolute bottom-12 left-10 right-10 text-white">
                    <p className="font-montserrat text-2xl font-light leading-snug">
                        &ldquo;{content.quote.text}&rdquo;
                    </p>
                    {content.quote.source && (
                        <p className="font-source-sans text-white/70 text-sm mt-2">
                            — {content.quote.source}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

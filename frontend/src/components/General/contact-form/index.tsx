"use client";

import React, { useEffect, useRef, useState } from "react";
import { Input, Field, Textarea, Fieldset, Button, Select } from "@headlessui/react";
import clsx from "clsx";
import { slugify } from "@/utils/utils";
import { useContactFormText } from "./ContactFormText";

interface ContactFormProps extends React.HTMLAttributes<HTMLDivElement> {
    primary?: boolean;
    secondary?: boolean;
    // When set, the parent confirms the send (the pop-up's toast) instead of the inline message.
    onSent?: () => void;
}

type SubmitState = "idle" | "loading" | "success" | "error";

const inputBase = clsx(
    "mt-1 block w-full rounded-md py-2.5 px-3.5 text-sm",
    "bg-white text-dark-grey placeholder:text-light-grey",
    "border border-slate-200",
    "focus:outline-none focus:ring-2 focus:ring-espacio-green/50 focus:border-espacio-green",
    "transition-colors duration-150",
);

const fieldLabels: Record<string, string> = {
    firstName: "First name",
    lastName: "Last name",
    email: "Email",
    phone: "Phone",
    company: "Company",
    referral: "How did you hear about us",
    comments: "Message",
};

const ContactForm: React.FC<ContactFormProps> = ({
    onSent,
    primary = false,
    secondary = false,
    ...props
}) => {
    const text = useContactFormText();
    const [submitState, setSubmitState] = useState<SubmitState>("idle");
    const [errorMessage, setErrorMessage] = useState<string>("");
    const thankYouRef = useRef<HTMLDivElement>(null);

    // The form it replaces had focus, so focus moves to the message and screen readers read it.
    useEffect(() => {
        if (submitState === "success") thankYouRef.current?.focus();
    }, [submitState]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitState("loading");
        setErrorMessage("");

        const form = e.currentTarget;
        const data = new FormData(form);

        const payload = {
            _subject: `Website enquiry from ${data.get("firstName")} ${data.get("lastName")}`,
            _gotcha: (data.get("_gotcha") as string) ?? "",
            firstName: (data.get("firstName") as string) ?? "",
            lastName: (data.get("lastName") as string) ?? "",
            email: (data.get("Email") as string) ?? "",
            phone: (data.get("phone") as string) ?? "",
            company: (data.get("company") as string) ?? "",
            referral: (data.get("referral") as string) ?? "",
            comments: (data.get("comments") as string) ?? "",
        };

        try {
            const res = await fetch(
                `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json", Accept: "application/json" },
                    body: JSON.stringify(payload),
                },
            );

            if (res.ok) {
                form.reset();
                setSubmitState(onSent ? "idle" : "success");
                onSent?.();
            } else {
                const json = (await res.json()) as {
                    errors?: { field?: string; message: string }[];
                };
                const messages = json.errors?.map((err) =>
                    err.field
                        ? `${fieldLabels[err.field] ?? err.field}: ${err.message}`
                        : err.message,
                );

                setErrorMessage(messages?.join(" ") || "Something went wrong. Please try again.");
                setSubmitState("error");
            }
        } catch {
            setErrorMessage(
                "Unable to send your message. Please check your connection and try again.",
            );
            setSubmitState("error");
        }
    };

    if (submitState === "success") {
        return (
            <div
                ref={thankYouRef}
                tabIndex={-1}
                className="rounded-lg border border-espacio-green/30 bg-iced-green px-6 py-8 text-center focus:outline-none"
            >
                <p className="font-montserrat text-lg font-light text-dark-grey">
                    {text.thankYouHeading}
                </p>
                {text.thankYouText && (
                    <p className="mt-2 font-source-sans text-sm text-dark-grey/80">
                        {text.thankYouText}
                    </p>
                )}
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit}>
            <Fieldset className="flex flex-col gap-4">
                <p className="font-source-sans text-sm">Fields marked * are required.</p>

                <input
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden
                    className="hidden"
                />

                {/* Name row */}
                <div className="grid grid-cols-2 gap-4">
                    <Field>
                        <label className="font-source-sans text-xs font-semibold uppercase tracking-wider text-current opacity-70 mb-1 block">
                            First Name *
                        </label>
                        <Input
                            name="firstName"
                            autoComplete="given-name"
                            aria-required
                            required
                            disabled={submitState === "loading"}
                            className={inputBase}
                            placeholder="First name"
                        />
                    </Field>
                    <Field>
                        <label className="font-source-sans text-xs font-semibold uppercase tracking-wider text-current opacity-70 mb-1 block">
                            Last Name *
                        </label>
                        <Input
                            name="lastName"
                            autoComplete="family-name"
                            aria-required
                            required
                            disabled={submitState === "loading"}
                            className={inputBase}
                            placeholder="Last name"
                        />
                    </Field>
                </div>

                {/* Email + phone row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field>
                        <label className="font-source-sans text-xs font-semibold uppercase tracking-wider text-current opacity-70 mb-1 block">
                            Email *
                        </label>
                        <Input
                            aria-required
                            required
                            name="Email"
                            autoComplete="email"
                            type="email"
                            disabled={submitState === "loading"}
                            className={inputBase}
                            placeholder="your@email.com"
                        />
                    </Field>
                    <Field>
                        <label className="font-source-sans text-xs font-semibold uppercase tracking-wider text-current opacity-70 mb-1 block">
                            Phone *
                        </label>
                        <Input
                            aria-required
                            required
                            name="phone"
                            autoComplete="tel"
                            type="tel"
                            disabled={submitState === "loading"}
                            className={inputBase}
                            placeholder="+63 9XX XXX XXXX"
                        />
                    </Field>
                </div>

                {/* Company + referral row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field>
                        <label className="font-source-sans text-xs font-semibold uppercase tracking-wider text-current opacity-70 mb-1 block">
                            Company
                        </label>
                        <Input
                            name="company"
                            autoComplete="organization"
                            disabled={submitState === "loading"}
                            className={inputBase}
                            placeholder="Your company"
                        />
                    </Field>
                    <Field>
                        <label className="font-source-sans text-xs font-semibold uppercase tracking-wider text-current opacity-70 mb-1 block">
                            How did you hear about us?
                        </label>
                        <Select
                            name="referral"
                            disabled={submitState === "loading"}
                            className={clsx(inputBase, "cursor-pointer")}
                        >
                            <option value="">Select one...</option>
                            {text.referralOptions.map((option) => (
                                <option key={option} value={slugify(option)}>
                                    {option}
                                </option>
                            ))}
                        </Select>
                    </Field>
                </div>

                {/* Message */}
                <Field>
                    <label className="font-source-sans text-xs font-semibold uppercase tracking-wider text-current opacity-70 mb-1 block">
                        Message *
                    </label>
                    <Textarea
                        aria-required
                        required
                        name="comments"
                        disabled={submitState === "loading"}
                        className={clsx(inputBase, "resize-y min-h-[100px]")}
                        rows={4}
                        placeholder="Tell us about your project..."
                    />
                </Field>

                {/* Error feedback */}
                {submitState === "error" && (
                    <p
                        role="alert"
                        className="font-source-sans text-sm text-espacio-red rounded-md border border-espacio-red/30 bg-red-50 px-4 py-2.5"
                    >
                        {errorMessage}
                    </p>
                )}

                {/* Submit buttons */}
                {primary && (
                    <Button
                        type="submit"
                        disabled={submitState === "loading"}
                        className={clsx(
                            "mt-2 w-full sm:w-auto font-source-sans font-semibold uppercase tracking-wider text-sm",
                            "text-white bg-espacio-red rounded-md px-8 py-3.5 border-2 border-espacio-red",
                            "hover:bg-white hover:text-espacio-red transition-colors duration-200",
                            "disabled:opacity-60 disabled:cursor-not-allowed",
                        )}
                    >
                        {submitState === "loading" ? "Sending..." : text.buttonLabel}
                    </Button>
                )}
                {secondary && (
                    <Button
                        type="submit"
                        disabled={submitState === "loading"}
                        className={clsx(
                            "mt-2 w-full font-source-sans font-semibold uppercase tracking-wider text-sm",
                            "text-white rounded-md px-8 py-3.5 border-2 border-white",
                            "hover:bg-white hover:text-espacio-red transition-colors duration-200",
                            "disabled:opacity-60 disabled:cursor-not-allowed",
                        )}
                    >
                        {submitState === "loading" ? "Sending..." : text.buttonLabel}
                    </Button>
                )}
            </Fieldset>
        </form>
    );
};

export default ContactForm;

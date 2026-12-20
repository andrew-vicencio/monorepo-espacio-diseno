"use client";

import React, { createContext, useContext } from "react";
import defaults from "@/content/siteSettings.json";
import type { ContactFormText } from "@/lib/siteSettings";

const ContactFormTextContext = createContext<ContactFormText>(defaults.contactForm);

// Gives every contact form, including the one in the consultation pop-up, its Site Settings text.
export const ContactFormTextProvider = ({
    text,
    children,
}: {
    text: ContactFormText;
    children: React.ReactNode;
}) => <ContactFormTextContext.Provider value={text}>{children}</ContactFormTextContext.Provider>;

export const useContactFormText = () => useContext(ContactFormTextContext);

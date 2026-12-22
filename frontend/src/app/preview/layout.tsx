import type { Metadata } from "next";
import type { ReactNode } from "react";
import StudioPreview from "@/components/preview/StudioPreview";

export const metadata: Metadata = {
    title: "Preview",
    robots: { index: false, follow: false },
};

export default function PreviewLayout({ children }: { children: ReactNode }) {
    return <StudioPreview>{children}</StudioPreview>;
}

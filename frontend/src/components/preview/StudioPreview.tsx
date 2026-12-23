"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { enableVisualEditing, type HistoryAdapterNavigate } from "@sanity/visual-editing";
import { moveMarkersToAttributes } from "@/lib/previewMarkers";
import { isPreviewPath, previewAddress } from "@/lib/previewPaths";
import { previewClient, useLiveMode } from "@/lib/previewStore";
import PreviewMessage from "./PreviewMessage";

type StudioConnectionProps = { onLiveQueries: () => void; onOverlay: () => void };

function StudioConnection({ onLiveQueries, onOverlay }: StudioConnectionProps) {
    const router = useRouter();
    const address = `${usePathname()}?${useSearchParams()}`.replace(/\?$/, "");

    const latestAddress = useRef(address);
    const tellStudio = useRef<HistoryAdapterNavigate>(undefined);

    useLiveMode({ client: previewClient, onConnect: onLiveQueries });

    // Presentation covers the page with an error until this connects too.
    useEffect(
        () =>
            enableVisualEditing({
                // Drafts are always live. Unanswered, Studio's refresh button loads a broken address.
                refresh: async () => {},
                history: {
                    subscribe: (navigate) => {
                        tellStudio.current = navigate;
                        navigate({ type: "replace", url: latestAddress.current });

                        return () => {
                            tellStudio.current = undefined;
                        };
                    },
                    update: ({ type, url }) => {
                        if (type === "pop") router.back();
                        else router[type](url);
                    },
                },
            }),
        [router],
    );

    useEffect(moveMarkersToAttributes, []);

    useEffect(() => {
        const handleMessage = ({ data }: MessageEvent) => {
            const forOverlay = data?.to === "visual-editing" || data?.to === "overlays";
            if (forOverlay && data.type?.endsWith("handshake/ack")) onOverlay();
        };

        window.addEventListener("message", handleMessage);
        return () => window.removeEventListener("message", handleMessage);
    }, [onOverlay]);

    // Keeps Studio's address bar and open document in step with the page.
    useEffect(() => {
        latestAddress.current = address;
        tellStudio.current?.({ type: "push", url: address });
    }, [address]);

    // Links in the menu, footer and page lead to public pages, so send them to the previews instead.
    useEffect(() => {
        const stayInPreview = (event: MouseEvent) => {
            const link = event.target instanceof Element && event.target.closest("a");
            const newTab = event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0;

            if (!link || !link.href || link.target || newTab) return;

            const url = new URL(link.href);
            if (url.origin !== window.location.origin || isPreviewPath(url.pathname)) return;

            event.preventDefault();
            router.push(previewAddress(url));
        };

        // On body, so a click that opens a field never gets here, and Next only sees it afterwards.
        document.body.addEventListener("click", stayInPreview);
        return () => document.body.removeEventListener("click", stayInPreview);
    }, [router]);

    return null;
}

// Mounted any earlier, children would query Sanity directly or lose Studio's list of the page's documents.
export default function StudioPreview({ children }: { children: ReactNode }) {
    const [inStudio, setInStudio] = useState(false);
    const [liveQueries, setLiveQueries] = useState(false);
    const [overlay, setOverlay] = useState(false);

    const handleLiveQueries = useCallback(() => setLiveQueries(true), []);
    const handleOverlay = useCallback(() => setOverlay(true), []);

    useEffect(() => setInStudio(window.self !== window.top || Boolean(window.opener)), []);

    return (
        <>
            {inStudio && (
                <StudioConnection onLiveQueries={handleLiveQueries} onOverlay={handleOverlay} />
            )}
            {liveQueries && overlay ? (
                children
            ) : (
                <PreviewMessage>Open this page from Studio to see the preview.</PreviewMessage>
            )}
        </>
    );
}

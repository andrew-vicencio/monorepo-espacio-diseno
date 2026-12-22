"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { enableVisualEditing } from "@sanity/visual-editing";
import { previewClient, useLiveMode } from "@/lib/previewStore";

function StudioConnection({ onConnect }: { onConnect: () => void }) {
    useLiveMode({ client: previewClient, onConnect });

    // Presentation covers the page with an error until this connects too.
    useEffect(() => enableVisualEditing(), []);

    return null;
}

// Children mount only once Studio answers, because their queries would otherwise go to Sanity directly.
export default function StudioPreview({ children }: { children: ReactNode }) {
    const [inStudio, setInStudio] = useState(false);
    const [connected, setConnected] = useState(false);

    const handleConnect = useCallback(() => setConnected(true), []);

    useEffect(() => setInStudio(window.self !== window.top || Boolean(window.opener)), []);

    return (
        <>
            {inStudio && <StudioConnection onConnect={handleConnect} />}
            {connected ? (
                children
            ) : (
                <p className="px-6 py-40 text-center font-source-sans text-lg text-dark-grey">
                    Open this page from Studio to see the preview.
                </p>
            )}
        </>
    );
}

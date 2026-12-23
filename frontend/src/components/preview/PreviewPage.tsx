"use client";

import { Component, type ReactNode } from "react";
import { useQuery } from "@/lib/previewStore";
import PreviewMessage from "./PreviewMessage";

type PreviewPageProps<T> = {
    // One GROQ query per name, all sent to Studio together.
    queries: Record<keyof T, string>;
    children: (drafts: T) => ReactNode;
};

type LastWorkingState = { page: ReactNode; broken: boolean };

// Drafts can lack a heading or photo the page needs, so the last version that worked stays up.
class LastWorking extends Component<{ page: ReactNode }, LastWorkingState> {
    // Null, not undefined, so a page that fails on its first draft counts as a change.
    state: LastWorkingState = { page: null, broken: false };

    lastWorking: ReactNode = undefined;

    static getDerivedStateFromError = () => ({ broken: true });

    static getDerivedStateFromProps = ({ page }: { page: ReactNode }, state: LastWorkingState) =>
        page === state.page ? null : { page, broken: page === undefined };

    componentDidMount() {
        this.remember();
    }

    componentDidUpdate() {
        this.remember();
    }

    remember() {
        if (!this.state.broken) this.lastWorking = this.state.page;
    }

    render() {
        const { page, broken } = this.state;

        if (broken && !this.lastWorking)
            return (
                <PreviewMessage>
                    This page can&rsquo;t be shown yet. Fill in the required fields in Studio.
                </PreviewMessage>
            );

        return (
            <>
                {broken ? this.lastWorking : page}
                {broken && (
                    <p
                        role="status"
                        className="fixed bottom-4 left-4 z-50 rounded-md bg-black px-5 py-3 font-source-sans text-sm text-white shadow-lg"
                    >
                        Showing the last version that worked. A required field is empty.
                    </p>
                )}
            </>
        );
    }
}

export default function PreviewPage<T>({ queries, children }: PreviewPageProps<T>) {
    const parts = Object.entries<string>(queries).map(([name, query]) => `"${name}": ${query}`);
    const { data } = useQuery<T>(`{${parts.join(", ")}}`);

    // Nothing to show until Studio's first answer.
    if (data === undefined) return null;

    let page: ReactNode;

    try {
        page = children(data as T);
    } catch {
        page = undefined;
    }

    return <LastWorking page={page} />;
}

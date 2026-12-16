import * as React from "react";

const breakpoints = { sm: 640, md: 768, lg: 1024, xl: 1280, "2xl": 1536 } as const;

type Breakpoint = keyof typeof breakpoints;
type ColumnsByBreakpoint = { base: number } & Partial<Record<Breakpoint, number>>;

// Column count at the current Tailwind breakpoint, e.g. { base: 2, sm: 3, lg: 5 }.
export const useColumnCount = (columns: ColumnsByBreakpoint) => {
    const [count, setCount] = React.useState(columns.base);
    const key = JSON.stringify(columns);

    React.useEffect(() => {
        const queries = (Object.keys(breakpoints) as Breakpoint[])
            .filter((bp) => columns[bp] !== undefined)
            .map((bp) => ({
                count: columns[bp] as number,
                media: window.matchMedia(`(min-width: ${breakpoints[bp]}px)`),
            }));

        const update = () => {
            const matched = queries.filter((q) => q.media.matches);
            setCount(matched.length ? matched[matched.length - 1].count : columns.base);
        };

        update();
        queries.forEach((q) => q.media.addEventListener("change", update));

        return () => queries.forEach((q) => q.media.removeEventListener("change", update));
    }, [key]);

    return count;
};

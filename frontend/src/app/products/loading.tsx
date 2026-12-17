const Block = ({ className }: { className: string }) => (
    <div className={`rounded-xl bg-light-grey/20 animate-pulse ${className}`} />
);

// Shown while a products page loads: the page's layout in pulsing placeholders.
export default function ProductsLoading() {
    return (
        <main
            className="flex flex-col gap-16 md:gap-20 pt-24 pb-16 md:pb-20 px-6 md:px-12 xl:px-24 2xl:px-36"
            aria-busy="true"
            aria-label="Loading products"
        >
            <div className="flex flex-col gap-10">
                <Block className="h-9 w-2/3 max-w-xl" />
                <div className="flex flex-wrap justify-center gap-4 md:gap-6">
                    {Array.from({ length: 5 }, (_, i) => (
                        <Block
                            key={i}
                            className="aspect-square w-[calc((100%_-_1rem)/2)] sm:w-[calc((100%_-_2rem)/3)] md:w-[calc((100%_-_3rem)/3)] lg:w-[calc((100%_-_6rem)/5)] xl:w-[calc((100%_-_7.5rem)/6)]"
                        />
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-10 md:h-[max(calc(100svh-8.5rem),30rem)]">
                <Block className="h-9 w-64" />
                <div className="flex flex-col md:flex-row items-start gap-8 md:gap-10 md:flex-1 md:min-h-0">
                    <div className="w-full md:w-44 lg:w-56 flex-shrink-0 flex flex-col gap-3">
                        {Array.from({ length: 5 }, (_, i) => (
                            <Block key={i} className="h-8 w-full" />
                        ))}
                    </div>
                    <div className="flex-1 w-full md:self-stretch grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-6 md:grid-rows-4 lg:grid-rows-3">
                        {Array.from({ length: 12 }, (_, i) => (
                            <div key={i} className="flex flex-col gap-2 md:min-h-0">
                                <Block className="aspect-square md:aspect-auto md:flex-1 md:min-h-0 w-full" />
                                <Block className="h-3 w-1/3" />
                                <Block className="h-4 w-2/3" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}

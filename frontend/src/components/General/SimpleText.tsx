import React from "react";
import { PortableText, type PortableTextBlock } from "@portabletext/react";

type SimpleTextProps = { value: PortableTextBlock[]; className?: string; strongClassName?: string };

// Paragraphs, bold and italic from a Sanity "Text" field; the class goes on each paragraph.
const SimpleText = ({
    value,
    className,
    strongClassName = "font-bold text-espacio-black",
}: SimpleTextProps) => (
    <PortableText
        value={value}
        components={{
            block: { normal: ({ children }) => <p className={className}>{children}</p> },
            marks: {
                strong: ({ children }) => <strong className={strongClassName}>{children}</strong>,
            },
        }}
    />
);

export default SimpleText;

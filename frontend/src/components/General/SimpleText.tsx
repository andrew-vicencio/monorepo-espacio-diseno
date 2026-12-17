import React from "react";
import { PortableText, type PortableTextBlock } from "@portabletext/react";

type SimpleTextProps = { value: PortableTextBlock[]; className?: string };

// Paragraphs and bold from a Sanity "Text" field; the class goes on each paragraph.
const SimpleText = ({ value, className }: SimpleTextProps) => (
    <PortableText
        value={value}
        components={{
            block: { normal: ({ children }) => <p className={className}>{children}</p> },
            marks: {
                strong: ({ children }) => (
                    <strong className="font-bold text-espacio-black">{children}</strong>
                ),
            },
        }}
    />
);

export default SimpleText;

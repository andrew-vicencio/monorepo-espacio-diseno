import { defineArrayMember, defineType } from "sanity";

// Paragraphs and bold, for page copy that doesn't need the full article editor.
export const simpleText = defineType({
    name: "simpleText",
    title: "Text",
    type: "array",
    of: [
        defineArrayMember({
            type: "block",
            styles: [{ title: "Paragraph", value: "normal" }],
            lists: [],
            marks: { decorators: [{ title: "Bold", value: "strong" }], annotations: [] },
        }),
    ],
});

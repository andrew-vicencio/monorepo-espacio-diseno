import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";
import { singletonTypes, structure } from "./structure";

const singletonActions = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
    name: "espacio-diseno",
    title: "Espacio Diseño",
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || "replace-me",
    dataset: process.env.SANITY_STUDIO_DATASET || "production",
    plugins: [structureTool({ structure }), visionTool()],
    schema: {
        types: schemaTypes,
        // Singletons open from the sidebar only, never from "Create new".
        templates: (templates) =>
            templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
    },
    document: {
        // No delete, duplicate or unpublish on singletons.
        actions: (actions, { schemaType }) =>
            singletonTypes.has(schemaType)
                ? actions.filter(({ action }) => action && singletonActions.has(action))
                : actions,
    },
});

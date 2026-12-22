import { defineConfig, isDev } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { presentationOptions } from "./previewConfig";
import { schemaTypes } from "./schemaTypes";
import { isMenuCategory } from "./schemaTypes/productCategory";
import { singletonTypes, structure } from "./structure";

const singletonActions = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
    name: "espacio-diseno",
    title: "Espacio Diseño",
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || "replace-me",
    dataset: process.env.SANITY_STUDIO_DATASET || "production",
    // Vision (the query tool) is for developers, so the deployed Studio leaves it out.
    plugins: [
        structureTool({ structure }),
        presentationTool(presentationOptions),
        ...(isDev ? [visionTool()] : []),
    ],
    schema: {
        types: schemaTypes,
        // Singletons open from the sidebar only, never from "Create new".
        templates: (templates) =>
            templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
    },
    document: {
        // No delete, duplicate or unpublish on singletons.
        actions: (actions, { schemaType, documentId }) => {
            if (singletonTypes.has(schemaType))
                return actions.filter(({ action }) => action && singletonActions.has(action));

            // Deleting or unpublishing a menu category would break its menu link.
            if (isMenuCategory(documentId))
                return actions.filter(
                    ({ action }) => action !== "delete" && action !== "unpublish",
                );

            return actions;
        },
    },
});

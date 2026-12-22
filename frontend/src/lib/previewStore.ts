import { createQueryStore } from "@sanity/react-loader";
import { client } from "./sanity";

// Studio runs these queries with the editor's login, so previews never need a token.
export const previewClient = client.withConfig({ perspective: "drafts", token: undefined });

export const { useLiveMode, useQuery } = createQueryStore({ client: previewClient, ssr: false });

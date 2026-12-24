import {
    BookIcon,
    CaseIcon,
    CogIcon,
    DocumentsIcon,
    EnvelopeIcon,
    HomeIcon,
    ImagesIcon,
    InfoOutlineIcon,
    PackageIcon,
    UsersIcon,
    WarningOutlineIcon,
} from "@sanity/icons";
import type { ListItemBuilder, StructureBuilder, StructureResolver } from "sanity/structure";

export const singletonTypes = new Set([
    "siteSettings",
    "homePage",
    "aboutPage",
    "servicesPage",
    "portfolioPage",
    "productsPage",
    "insightsPage",
    "careersPage",
    "contactPage",
    "notFoundPage",
]);

// The list item id must differ from the document id, or the item disappears.
const singleton = (S: StructureBuilder, type: string, title: string, icon: typeof CogIcon) =>
    S.listItem()
        .title(title)
        .id(`${type}Singleton`)
        .icon(icon)
        .child(S.document().schemaType(type).documentId(type).title(title));

const folder = (S: StructureBuilder, title: string, items: ListItemBuilder[]) =>
    S.listItem().title(title).child(S.list().title(title).items(items));

export const structure: StructureResolver = (S) =>
    S.list()
        .title("Content")
        .items([
            singleton(S, "siteSettings", "Site Settings", CogIcon),
            folder(S, "Pages", [
                singleton(S, "homePage", "Home Page", HomeIcon),
                singleton(S, "aboutPage", "About Page", InfoOutlineIcon),
                singleton(S, "servicesPage", "Services Page", CaseIcon),
                singleton(S, "portfolioPage", "Portfolio Page", ImagesIcon),
                singleton(S, "productsPage", "Products Page", PackageIcon),
                singleton(S, "insightsPage", "Insights Page", BookIcon),
                singleton(S, "careersPage", "Careers Page", UsersIcon),
                singleton(S, "contactPage", "Contact Page", EnvelopeIcon),
                singleton(S, "notFoundPage", "Page Not Found", WarningOutlineIcon),
            ]).icon(DocumentsIcon),
            S.divider(),
            folder(S, "Editorial", [
                S.documentTypeListItem("post").title("Posts"),
                S.documentTypeListItem("project").title("Projects"),
            ]),
            folder(S, "Catalogue", [
                S.documentTypeListItem("product").title("Products"),
                S.documentTypeListItem("productCategory").title("Categories"),
                S.documentTypeListItem("productTag").title("Tags"),
                S.documentTypeListItem("service").title("Services"),
            ]),
            folder(S, "Clients & Testimonials", [
                S.documentTypeListItem("client").title("Clients"),
                S.documentTypeListItem("testimonial")
                    .title("Client Testimonials")
                    .child(
                        S.documentTypeList("testimonial")
                            .title("Client Testimonials")
                            .defaultOrdering([{ field: "order", direction: "asc" }]),
                    ),
            ]),
        ]);

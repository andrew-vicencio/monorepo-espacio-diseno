import { client } from "./sanity";

export const CLIENTS_QUERY = `*[_type == "client"] | order(_createdAt asc) {
  _id,
  name,
  logo
}`;

export const PRODUCT_CATEGORIES_QUERY = `*[_type == "productCategory"] | order(_createdAt asc) {
  _id,
  title,
  slug,
  image{ ..., "alt": alt }
}`;

export async function getClients() {
    return client.fetch(CLIENTS_QUERY);
}

export async function getProductCategories() {
    return client.fetch(PRODUCT_CATEGORIES_QUERY);
}

export const SERVICES_QUERY = `*[_type == "service"] | order(order asc, _createdAt asc) {
  _id,
  title,
  description,
  image{ ..., "alt": alt }
}`;

export const PROJECTS_QUERY = `*[_type == "project"] | order(_createdAt desc) {
  _id,
  title,
  client,
  featured,
  coverImage{ ..., "alt": alt },
  images[]{ ..., "alt": alt },
  videoUrl,
  body
}`;

// Newest first; the id keeps products added together (like the first import) in a set order.
export const PRODUCTS_QUERY = `*[_type == "product"] | order(_createdAt desc, _id asc) {
  _id,
  name,
  tags,
  description,
  image{ ..., "alt": alt },
  "category": category->{ title, slug }
}`;

export const POSTS_QUERY = `*[_type == "post" && defined(slug.current)] | order(coalesce(publishedAt, _createdAt) desc) {
  _id,
  _updatedAt,
  title,
  slug,
  "excerpt": coalesce(excerpt, ""),
  "publishedAt": coalesce(publishedAt, _createdAt),
  "coverImage": select(defined(coverImage.asset) => coverImage),
  body
}`;

export async function getPosts() {
    return client.fetch(POSTS_QUERY);
}

export async function getProducts() {
    return client.fetch(PRODUCTS_QUERY);
}

export async function getServices() {
    return client.fetch(SERVICES_QUERY);
}

export async function getProjects() {
    return client.fetch(PROJECTS_QUERY);
}

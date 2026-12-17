export function capitalize(str: string) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// In Philippine time, so the build and every visitor show the same day.
const dateFormat = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Manila",
});

export function formatDate(date: string | Date) {
    return dateFormat.format(new Date(date));
}

// "Design & Planning" → "design-planning"
export function slugify(text: string) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

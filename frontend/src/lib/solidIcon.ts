import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";

// require() gets a separate copy, so the full set stays out of the public pages' shared scripts.
const { fas } = require("@fortawesome/free-solid-svg-icons") as {
    fas: Record<string, IconDefinition>;
};

const icons = Object.values(fas);

// Any free solid icon, by name or by an old name Font Awesome still accepts.
export const solidIcon = (name: string) =>
    icons.find(({ iconName, icon }) => iconName === name || icon[2].includes(name));

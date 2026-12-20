import { fas, type IconDefinition } from "@fortawesome/free-solid-svg-icons";

const icons = Object.values(fas) as IconDefinition[];

// Any free solid icon, by name or by an old name Font Awesome still accepts.
export const solidIcon = (name: string) =>
    icons.find(({ iconName, icon }) => iconName === name || icon[2].includes(name));

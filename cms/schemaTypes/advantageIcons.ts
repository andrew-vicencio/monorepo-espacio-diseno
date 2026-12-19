import {
    fas,
    faArrowsSplitUpAndLeft,
    faAward,
    faBuilding,
    faClipboardCheck,
    faClock,
    faCompassDrafting,
    faCouch,
    faHandshake,
    faHelmetSafety,
    faLeaf,
    faLightbulb,
    faListCheck,
    faMagnifyingGlassChart,
    faPenFancy,
    faRankingStar,
    faRulerCombined,
    faScrewdriverWrench,
    faShieldHalved,
    faThumbsUp,
    faUsers,
    type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";

// The grid's quick picks; editors can also type the name of any other free solid icon.
export const advantageIcons: { title: string; icon: IconDefinition }[] = [
    { title: "Checklist", icon: faListCheck },
    { title: "Fountain pen", icon: faPenFancy },
    { title: "Rulers", icon: faRulerCombined },
    { title: "Drafting compass", icon: faCompassDrafting },
    { title: "Ranking star", icon: faRankingStar },
    { title: "Split arrows", icon: faArrowsSplitUpAndLeft },
    { title: "Magnifier and chart", icon: faMagnifyingGlassChart },
    { title: "Clipboard with tick", icon: faClipboardCheck },
    { title: "Handshake", icon: faHandshake },
    { title: "Award", icon: faAward },
    { title: "Clock", icon: faClock },
    { title: "Shield", icon: faShieldHalved },
    { title: "Light bulb", icon: faLightbulb },
    { title: "People", icon: faUsers },
    { title: "Building", icon: faBuilding },
    { title: "Sofa", icon: faCouch },
    { title: "Hard hat", icon: faHelmetSafety },
    { title: "Tools", icon: faScrewdriverWrench },
    { title: "Leaf", icon: faLeaf },
    { title: "Thumbs up", icon: faThumbsUp },
];

export const findAdvantageIcon = (name?: string) =>
    advantageIcons.find(({ icon }) => icon.iconName === name);

const solidIcons = Object.values(fas) as IconDefinition[];

// The same lookup as the site's (frontend/src/lib/solidIcon.ts): by name, or by an old name.
export const solidIcon = (name: string) =>
    solidIcons.find(({ iconName, icon }) => iconName === name || icon[2].includes(name));

// Takes "couch", "fa-couch", "fa-solid fa-couch" or a pasted <i class="fa-solid fa-couch"></i>.
export const findSolidIcon = (input: string) => {
    const text = (input.match(/class=["']([^"']*)/)?.[1] ?? input).trim().toLowerCase();
    const names = text.includes("fa-")
        ? text.split(/\s+/).map((className) => className.replace(/^fa-/, ""))
        : [text.replace(/\s+/g, "-")];

    return text ? names.map(solidIcon).find(Boolean) : undefined;
};

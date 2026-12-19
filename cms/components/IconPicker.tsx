import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { Card, Flex, Grid, Text } from "@sanity/ui";
import { set, type StringInputProps } from "sanity";
import { advantageIcons, findAdvantageIcon } from "../schemaTypes/advantageIcons";

export const FontAwesomeSvg = ({ icon, size = 24 }: { icon: IconDefinition; size?: number }) => {
    const [width, height, , , path] = icon.icon;

    return (
        <svg
            viewBox={`0 0 ${width} ${height}`}
            width={size}
            height={size}
            fill="currentColor"
            aria-hidden
        >
            {(Array.isArray(path) ? path : [path]).map((d) => (
                <path key={d} d={d} />
            ))}
        </svg>
    );
};

// List previews show the chosen icon in place of a thumbnail.
export const advantageIconMedia = (name?: string) => {
    const match = findAdvantageIcon(name);
    return match ? () => <FontAwesomeSvg icon={match.icon} size={20} /> : undefined;
};

// Every icon is shown with its name; the chosen one is highlighted.
export const IconPicker = ({ value, onChange, readOnly }: StringInputProps) => (
    <Grid columns={[2, 3, 4]} gap={2}>
        {advantageIcons.map(({ title, icon }) => {
            const selected = value === icon.iconName;

            return (
                <Card
                    key={icon.iconName}
                    as="button"
                    type="button"
                    padding={3}
                    radius={2}
                    border
                    tone={selected ? "primary" : "default"}
                    selected={selected}
                    aria-pressed={selected}
                    disabled={readOnly}
                    onClick={() => onChange(set(icon.iconName))}
                    style={{ cursor: readOnly ? "default" : "pointer" }}
                >
                    <Flex direction="column" align="center" gap={3}>
                        <FontAwesomeSvg icon={icon} />
                        <Text size={1} align="center" weight={selected ? "semibold" : "regular"}>
                            {title}
                        </Text>
                    </Flex>
                </Card>
            );
        })}
    </Grid>
);

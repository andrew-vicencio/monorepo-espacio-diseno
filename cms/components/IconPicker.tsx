import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { LaunchIcon } from "@sanity/icons";
import { Box, Card, Flex, Grid, Stack, Text, TextInput } from "@sanity/ui";
import { useState } from "react";
import { set, type StringInputProps } from "sanity";
import { advantageIcons, findSolidIcon, solidIcon } from "../schemaTypes/advantageIcons";

// Version 6, the site's; fontawesome.com otherwise shows version 7, whose new icons the site lacks.
const iconSearchUrl = "https://fontawesome.com/v6/search?ic=free-collection&s=solid";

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
    const icon = name ? solidIcon(name) : undefined;
    return icon ? () => <FontAwesomeSvg icon={icon} size={20} /> : undefined;
};

// A grid of suggested icons, then a box for any other free solid icon by name.
export const IconPicker = ({ value, onChange, readOnly, elementProps }: StringInputProps) => {
    const [draft, setDraft] = useState<string>();
    const [rejected, setRejected] = useState(false);

    const text = draft ?? value ?? "";
    const match = findSolidIcon(text);

    const choose = (name: string) => {
        if (name !== value) onChange(set(name));
        setDraft(undefined);
        setRejected(false);
    };

    // Only a name Font Awesome knows is saved; anything else leaves the icon as it was.
    const save = () => {
        if (draft === undefined) return;

        if (match) choose(match.iconName);
        else if (draft.trim()) setRejected(true);
        else setDraft(undefined);
    };

    return (
        <Stack space={4}>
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
                            onClick={() => choose(icon.iconName)}
                            style={{ cursor: readOnly ? "default" : "pointer" }}
                        >
                            <Flex direction="column" align="center" gap={3}>
                                <FontAwesomeSvg icon={icon} />
                                <Text
                                    size={1}
                                    align="center"
                                    weight={selected ? "semibold" : "regular"}
                                >
                                    {title}
                                </Text>
                            </Flex>
                        </Card>
                    );
                })}
            </Grid>

            <Stack space={3}>
                <Text as="label" htmlFor={elementProps.id} size={1} weight="medium">
                    Or type the name of any free Font Awesome icon
                </Text>
                <TextInput
                    {...elementProps}
                    value={text}
                    placeholder="For example: couch"
                    prefix={
                        <Box padding={2} style={{ lineHeight: 0 }}>
                            {match ? (
                                <FontAwesomeSvg icon={match} size={20} />
                            ) : (
                                <Box style={{ width: 20, height: 20 }} />
                            )}
                        </Box>
                    }
                    onChange={(event) => {
                        setDraft(event.currentTarget.value);
                        setRejected(false);
                    }}
                    onBlur={(event) => {
                        save();
                        elementProps.onBlur(event);
                    }}
                    onKeyDown={(event) => {
                        if (event.key !== "Enter") return;

                        event.preventDefault();
                        save();
                    }}
                />
                {rejected && (
                    <Card tone="critical" border radius={2} padding={3}>
                        <Text size={1}>
                            Font Awesome has no free solid icon called “{text.trim()}”. The icon
                            hasn't changed.
                        </Text>
                    </Card>
                )}
                <Text size={1} muted>
                    <a href={iconSearchUrl} target="_blank" rel="noreferrer">
                        Browse Font Awesome's free solid icons (version 6) <LaunchIcon />
                    </a>
                </Text>
            </Stack>
        </Stack>
    );
};

import { AddIcon, CloseIcon } from "@sanity/icons";
import { Button, Flex, Stack, TextInput, useToast } from "@sanity/ui";
import { useEffect, useState } from "react";
import {
    type ArrayOfObjectsInputProps,
    insert,
    type Reference,
    set,
    setIfMissing,
    unset,
    useClient,
} from "sanity";

type Tag = { _id: string; title: string };

const allTagsQuery = `*[_type == "productTag" && defined(title)] | order(lower(title) asc){ _id, title }`;

// "Height adjustable" and "height-adjustable" count as the same tag.
const simplify = (text: string) => text.toLowerCase().replace(/[\s-]+/g, "");

export const TagsInput = ({
    value,
    onChange,
    readOnly,
    elementProps,
}: ArrayOfObjectsInputProps) => {
    const selected = (value ?? []) as (Reference & { _key: string })[];

    const client = useClient({ apiVersion: "2025-02-19" });
    const toast = useToast();
    const [tags, setTags] = useState<Tag[]>();
    const [query, setQuery] = useState("");

    useEffect(() => {
        client
            .fetch<Tag[]>(allTagsQuery, {}, { perspective: "published" })
            .then(setTags, console.error);
    }, [client]);

    // Products keep their link to a deleted tag, so hide it here.
    const visible = selected.filter((ref) => !tags || tags.some((tag) => tag._id === ref._ref));

    const search = simplify(query);
    const isSelected = (tag: Tag) => selected.some((ref) => ref._ref === tag._id);
    const matches = search
        ? (tags ?? []).filter((tag) => simplify(tag.title).includes(search))
        : [];
    const exactMatch = matches.find((tag) => simplify(tag.title) === search);
    const suggestions = matches
        .filter((tag) => !isSelected(tag))
        .sort((a, b) => Number(b === exactMatch) - Number(a === exactMatch));

    const add = (tag: Tag) => {
        setQuery("");
        onChange([
            setIfMissing([]),
            insert(
                [{ _type: "reference", _key: tag._id, _ref: tag._id, _weak: true }],
                "after",
                [-1],
            ),
        ]);
    };

    // Created without a "drafts." id, so the tag is published straight away.
    const create = async () => {
        const title = query.trim();
        setQuery("");

        try {
            const tag = await client.create({ _type: "productTag", title });
            setTags((current = []) => [...current, tag]);
            add(tag);
        } catch {
            setQuery(title);
            toast.push({ status: "error", title: `Couldn't create “${title}”. Try again.` });
        }
    };

    const remove = (key: string) => {
        const rest = selected.filter((ref) => ref._key !== key);
        onChange(rest.length > 0 ? set(rest) : unset());
    };

    const options = [
        ...suggestions.map((tag) => ({ text: tag.title, icon: undefined, pick: () => add(tag) })),
        ...(search && !exactMatch
            ? [{ text: `Create “${query.trim()}”`, icon: AddIcon, pick: create }]
            : []),
    ];

    return (
        <Stack space={2}>
            {visible.length > 0 && (
                <Flex gap={1} wrap="wrap">
                    {visible.map((ref) => {
                        const title = tags?.find((tag) => tag._id === ref._ref)?.title ?? "…";

                        return (
                            <Button
                                key={ref._key}
                                mode="ghost"
                                padding={2}
                                text={title}
                                iconRight={readOnly ? undefined : CloseIcon}
                                aria-label={readOnly ? undefined : `Remove ${title}`}
                                disabled={readOnly}
                                onClick={() => remove(ref._key)}
                            />
                        );
                    })}
                </Flex>
            )}

            <TextInput
                {...elementProps}
                value={query}
                placeholder="Type a tag"
                readOnly={readOnly}
                onChange={(event) => setQuery(event.currentTarget.value)}
                onKeyDown={(event) => event.key === "Enter" && options[0]?.pick()}
            />

            {options.map(({ text, icon, pick }, index) => (
                <Button
                    key={text}
                    mode="bleed"
                    justify="flex-start"
                    text={text}
                    icon={icon}
                    selected={index === 0}
                    onClick={pick}
                />
            ))}
        </Stack>
    );
};

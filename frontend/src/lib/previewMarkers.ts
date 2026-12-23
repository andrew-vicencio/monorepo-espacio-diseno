import { vercelStegaDecode, vercelStegaSplit } from "@vercel/stega";

const moveMarker = (text: Text) => {
    const { cleaned, encoded } = vercelStegaSplit(text.data);
    const element = text.parentElement;
    if (!encoded || !element) return;

    element.dataset.sanity = JSON.stringify(vercelStegaDecode(encoded));
    element.dataset.sanityDragDisable = "true";
    text.data = cleaned;
};

const moveMarkersIn = (node: Node) => {
    const texts = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    if (node instanceof Text) moveMarker(node);
    while (texts.nextNode()) moveMarker(texts.currentNode as Text);
};

// Firefox adds letter spacing to the hidden characters, so they become an attribute Studio also reads.
export function moveMarkersToAttributes() {
    const observer = new MutationObserver((changes) =>
        changes.forEach(({ type, target, addedNodes }) =>
            type === "characterData" ? moveMarkersIn(target) : addedNodes.forEach(moveMarkersIn),
        ),
    );

    moveMarkersIn(document.body);
    observer.observe(document.body, { characterData: true, childList: true, subtree: true });

    return () => observer.disconnect();
}

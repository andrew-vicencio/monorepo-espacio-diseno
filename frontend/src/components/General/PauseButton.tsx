import React from "react";
import clsx from "clsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPause, faPlay } from "@fortawesome/free-solid-svg-icons";

type PauseButtonProps = {
    paused: boolean;
    onToggle: () => void;
    // What it controls, e.g. "client logos".
    label: string;
    className?: string;
};

// Hidden for visitors who prefer less motion, since nothing plays by itself for them.
const PauseButton = ({ paused, onToggle, label, className }: PauseButtonProps) => (
    <button
        type="button"
        className={clsx(
            "flex flex-shrink-0 items-center justify-center rounded-full motion-reduce:hidden",
            "text-dark-grey hover:text-espacio-red transition-colors",
            className,
        )}
        aria-label={`${paused ? "Play" : "Pause"} ${label}`}
        onClick={onToggle}
    >
        <FontAwesomeIcon icon={paused ? faPlay : faPause} />
    </button>
);

export default PauseButton;

import React from "react";

// Each line of an editor's text on its own line; breakClass can limit the breaks to some screens.
const Lines = ({ text, breakClass }: { text: string; breakClass?: string }) =>
    text.split("\n").map((line, i) => (
        <React.Fragment key={i}>
            {i > 0 && (
                <>
                    {" "}
                    <br className={breakClass} />
                </>
            )}
            {line}
        </React.Fragment>
    ));

export default Lines;

import type { ReactNode } from "react";

const PreviewMessage = ({ children }: { children: ReactNode }) => (
    <p className="px-6 py-40 text-center font-source-sans text-lg text-dark-grey">{children}</p>
);

export default PreviewMessage;

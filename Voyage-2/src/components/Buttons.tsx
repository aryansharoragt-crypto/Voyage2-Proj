import type { ReactNode } from "react";

interface Props {
    children: ReactNode;
    onClick: () => void;
    color: string;
}

function Buttons({children, onClick, color}: Props) {

    return (
        <>
            <button type = "button" className = {"btn btn-" + color} onClick = {onClick}>{children}</button>
        </>
    )
}

export default Buttons;
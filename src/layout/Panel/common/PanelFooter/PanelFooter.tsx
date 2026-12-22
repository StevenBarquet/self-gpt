// ---Dependencies
import type { ReactElement, ReactNode } from "react";
// ---Styles
import style from "./PanelFooter.module.scss";

interface Props {
	children: ReactNode;
	className?: string;
}

/**
 * PanelFooter Component: Pie fijo de las pestañas del panel lateral; el contenido se desvanece debajo
 */
export function PanelFooter({ children, className = "" }: Props): ReactElement {
	// -----------------------RENDER
	return (
		<footer className={`${style.PanelFooter} ${className}`}>{children}</footer>
	);
}

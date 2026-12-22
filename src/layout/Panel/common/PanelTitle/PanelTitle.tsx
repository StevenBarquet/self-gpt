// ---Dependencies
import { Icon } from "@iconify/react";
import { Button } from "antd";
import type { ReactElement } from "react";
// ---Styles
import style from "./PanelTitle.module.scss";

interface Props {
	title: string;
	icon: string;
	/** Sin esto el encabezado es solo informativo (p. ej. Pinned) */
	toggleSelectAll?: () => void;
}

/**
 * PanelTitle Component: Encabezado de sección del panel lateral, con acción opcional de seleccionar todo
 */
export function PanelTitle({ title, icon, toggleSelectAll }: Props): ReactElement {
	// -----------------------RENDER
	return (
		<header className={style.PanelTitle}>
			<Icon icon={icon} />
			<span className="title">{title}</span>
			{toggleSelectAll && (
				<Button
					type="text"
					size="small"
					icon={<Icon icon="tabler:select" />}
					onClick={toggleSelectAll}
				>
					Select all
				</Button>
			)}
		</header>
	);
}

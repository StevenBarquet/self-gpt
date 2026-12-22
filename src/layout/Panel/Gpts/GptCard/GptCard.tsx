// ---Dependencies

import { Icon } from "@iconify/react";
import { Button, Checkbox, Tooltip } from "antd";
import React, { useState } from "react";
import { DynamicIcon } from "src/common/DynamicIcon/DynamicIcon";
import type { GPT } from "src/database/GPTs/definitions";
import type { WithId } from "src/utils/functions/typesUtils";
// ---Styles
import style from "./GptCard.module.scss";

interface Props extends WithId<GPT> {
	onClickGpt: (id: string) => void;
	isActive: boolean;
	isFirst?: boolean;
	isLast?: boolean;
	isCheckSelected: boolean;
	toggleSelectOne: (id: string) => void;
	onDelete: (id: string) => void;
	onEditGpt: (id: string) => void;
	onMoveGpt: (id: string, direction: "up" | "down") => void;
}

/**
 * GptCard Component:  Descripción del comportamiento...
 * @param {Props} props - Parámetros del componente como: ...
 */
export function GptCard({
	icon,
	name,
	description,
	id,
	isActive,
	isCheckSelected,
	isFirst,
	isLast,
	onClickGpt,
	toggleSelectOne,
	onDelete,
	onEditGpt,
	onMoveGpt,
}: Props) {
	// -----------------------CONSTS, HOOKS, STATES
	const [visible, setVisible] = useState(false);
	// -----------------------MAIN METHODS
	const showTooltip = () => {
		setVisible(true);
		setTimeout(() => {
			setVisible(false);
		}, 5000); // Oculta el tooltip después de 8 segundos
	};
	function onClick() {
		onClickGpt(id);
	}
	// -----------------------AUX METHODS
	// -----------------------RENDER
	return (
		<div className={style["GptCard"]}>
			<Checkbox checked={isCheckSelected} onClick={() => toggleSelectOne(id)} />
			<Tooltip title={description}>
				<Button
					onClick={onClick}
					type="text"
					className={`gptBtn ${isActive ? "gptBtn-active" : ""}`}
				>
					<DynamicIcon icon={icon} />
					<section>
						<h5>{name}</h5>
						<p>{description}</p>
					</section>
				</Button>
			</Tooltip>
			<div className="options">
				<Button onClick={() => onDelete(id)} danger type="text">
					<Icon icon="bi:trash-fill" />
				</Button>
				<Button onClick={() => onEditGpt(id)} type="text">
					<Icon icon="mingcute:edit-line" />
				</Button>
				<Tooltip title={description} open={visible}>
					<Button onClick={showTooltip} type="text">
						<Icon icon="memory:tooltip-above-help" />
					</Button>
				</Tooltip>
				<Button
					onClick={() => onMoveGpt(id, "up")}
					type="text"
					disabled={isFirst}
					className="orderUp"
					aria-label="Move up"
				>
					<Icon icon="mdi:arrow-up-bold" />
				</Button>
				<Button
					onClick={() => onMoveGpt(id, "down")}
					type="text"
					disabled={isLast}
					className="orderDown"
					aria-label="Move down"
				>
					<Icon icon="mdi:arrow-down-bold" />
				</Button>
			</div>
		</div>
	);
}

// ---Dependencies

import { Icon } from "@iconify/react";
import { Button, Checkbox, Tooltip } from "antd";
import React, { useState } from "react";
import { DynamicIcon } from "src/common/DynamicIcon/DynamicIcon";
import type { Conversation } from "src/database/Conversations/definitions";
import type { GPT } from "src/database/GPTs/definitions";
import { splitByQuery } from "src/utils/functions/searchUtils";
import type { WithId } from "src/utils/functions/typesUtils";
import { HighlightedText } from "../HighlightedText/HighlightedText";
// ---Styles
import style from "./ChatCard.module.scss";

interface Props extends WithId<Conversation> {
	onClickConversation: (id: string) => void;
	onDelete: (id: string) => void;
	onRename: (id: string) => void;
	onTogglePin: (id: string) => void;
	isActive: boolean;
	onGetGpt: (id: string) => WithId<GPT> | undefined;
	isCheckSelected: boolean;
	toggleSelectOne: (id: string) => void;
	/** Búsqueda activa: resalta sus palabras en el nombre */
	highlight?: string;
}

/**
 * ChatCard Component:  Descripción del comportamiento...
 * @param {Props} props - Parámetros del componente como: ...
 */
export function ChatCard({
	name,
	onClickConversation,
	isActive,
	id,
	onGetGpt,
	gpt_base,
	onDelete,
	onRename,
	onTogglePin,
	pinned: isPinned,
	isCheckSelected,
	toggleSelectOne,
	highlight,
}: Props) {
	// -----------------------CONSTS, HOOKS, STATES
	const gpt = onGetGpt(gpt_base!);
	const [visible, setVisible] = useState(false);
	const smallTooltip = name?.substring(0, 65) + "...";
	// -----------------------MAIN METHODS
	const showTooltip = () => {
		setVisible(true);
		setTimeout(() => {
			setVisible(false);
		}, 5000); // Oculta el tooltip después de 8 segundos
	};

	function onClick() {
		onClickConversation(id);
	}

	// -----------------------AUX METHODS
	// -----------------------RENDER
	if (!gpt) return null; // No debería existir una conversación sin gpt de referencia
	return (
		<div className={style["ChatCard"]}>
			<Checkbox checked={isCheckSelected} onClick={() => toggleSelectOne(id)} />
			<Tooltip title={smallTooltip}>
				<Button
					onClick={onClick}
					type="text"
					className={`chatBtn ${isActive ? "chatBtn-active" : ""}`}
				>
					<DynamicIcon icon={gpt.icon} />
					<section>
						<p>
							{highlight ? (
								<HighlightedText segments={splitByQuery(name ?? "", highlight)} />
							) : (
								name
							)}
						</p>
					</section>
				</Button>
			</Tooltip>
			<div className="options">
				<Button
					onClick={() => onTogglePin(id)}
					type="text"
					className={isPinned ? "pinned" : ""}
					aria-label={isPinned ? "Unpin conversation" : "Pin conversation"}
				>
					<Icon icon={isPinned ? "mdi:pin" : "mdi:pin-outline"} />
				</Button>
				<Button onClick={() => onRename(id)} type="text" aria-label="Rename conversation">
					<Icon icon="mdi:pencil" />
				</Button>
				<Tooltip title={name} open={visible}>
					<Button onClick={showTooltip} type="text" aria-label="Show full name">
						<Icon icon="memory:tooltip-above-help" />
					</Button>
				</Tooltip>
				<Button onClick={() => onDelete(id)} danger type="text" aria-label="Delete conversation">
					<Icon icon="bi:trash-fill" />
				</Button>
			</div>
		</div>
	);
}

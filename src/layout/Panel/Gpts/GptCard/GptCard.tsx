// ---Dependencies
import { Icon } from "@iconify/react";
import { Button, Checkbox, Dropdown, type MenuProps, Tooltip } from "antd";
import type { ReactElement } from "react";
import { DynamicIcon } from "src/common/DynamicIcon/DynamicIcon";
import type { GPT } from "src/database/GPTs/definitions";
import { swalInfo } from "src/utils/functions/alertUtils";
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

type MenuKey = "edit" | "details" | "up" | "down" | "delete";

/**
 * GptCard Component: Card de un GPT con sus acciones agrupadas en un menú de tres puntos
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
}: Props): ReactElement {
	// -----------------------CONSTS, HOOKS, STATES
	const menuItems: MenuProps["items"] = [
		{ key: "edit", label: "Edit", icon: <Icon icon="mingcute:edit-line" /> },
		// En móvil no hay hover para el tooltip de la card: aquí se ve la descripción completa
		{ key: "details", label: "Details", icon: <Icon icon="mdi:information-outline" /> },
		{ key: "up", label: "Move up", icon: <Icon icon="mdi:arrow-up-bold" />, disabled: isFirst },
		{ key: "down", label: "Move down", icon: <Icon icon="mdi:arrow-down-bold" />, disabled: isLast },
		{ type: "divider" },
		{ key: "delete", label: "Delete", icon: <Icon icon="bi:trash-fill" />, danger: true },
	];

	// -----------------------MAIN METHODS
	const actions: Record<MenuKey, () => void> = {
		edit: () => onEditGpt(id),
		details: () => swalInfo(name, description),
		up: () => onMoveGpt(id, "up"),
		down: () => onMoveGpt(id, "down"),
		delete: () => onDelete(id),
	};

	const onMenuClick: MenuProps["onClick"] = ({ key }) => actions[key as MenuKey]();

	// -----------------------RENDER
	return (
		<div className={style.GptCard}>
			<Checkbox checked={isCheckSelected} onClick={() => toggleSelectOne(id)} />
			<Tooltip title={description}>
				<Button
					onClick={() => onClickGpt(id)}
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
			<Dropdown
				menu={{ items: menuItems, onClick: onMenuClick }}
				trigger={["click"]}
				placement="bottomRight"
			>
				<Button type="text" className="menuBtn" aria-label="GPT options">
					<Icon icon="mdi:dots-vertical" />
				</Button>
			</Dropdown>
		</div>
	);
}

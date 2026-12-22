// ---Dependencies
import { Icon } from "@iconify/react";
import { Button, ConfigProvider, Tooltip } from "antd";
import type { ReactElement } from "react";
// ---Components
import { PanelFooter } from "../../common/PanelFooter/PanelFooter";
// ---Config
import { ACCENT_COLOR } from "src/appConfig/constants";
// ---Styles
import style from "./GptFooter.module.scss";

interface Props {
	onCreateGpt: () => void;
	onBatchDeleteGpt: () => void;
	selectedIds: string[];
}

/**
 * GptFooter Component: Crear GPT (acción principal) y borrar los seleccionados
 */
export function GptFooter({
	selectedIds,
	onCreateGpt,
	onBatchDeleteGpt,
}: Props): ReactElement {
	// -----------------------RENDER
	return (
		<PanelFooter className={style.GptFooter}>
			<ConfigProvider theme={{ token: { colorPrimary: ACCENT_COLOR } }}>
				<Button
					className="createBtn"
					type="primary"
					size="large"
					icon={<Icon icon="mdi:plus" />}
					onClick={onCreateGpt}
				>
					New GPT
				</Button>
			</ConfigProvider>
			<Tooltip title="Delete selected">
				<Button
					danger
					size="large"
					disabled={!selectedIds.length}
					icon={<Icon icon="bi:trash-fill" />}
					onClick={onBatchDeleteGpt}
					aria-label={`Delete ${selectedIds.length} selected`}
				>
					{selectedIds.length}
				</Button>
			</Tooltip>
		</PanelFooter>
	);
}

// ---Dependencies
import { Icon } from "@iconify/react";
import { Button } from "antd";
import type { ReactElement } from "react";
// ---Components
import { PanelFooter } from "../../common/PanelFooter/PanelFooter";

interface Props {
	selectedIds: string[];
	onBatchDelete: () => void;
}

/**
 * ChatFooter Component: Borrar las conversaciones seleccionadas
 */
export function ChatFooter({ selectedIds, onBatchDelete }: Props): ReactElement {
	// -----------------------RENDER
	return (
		<PanelFooter className="ChatFooter">
			<Button
				block
				danger
				size="large"
				disabled={!selectedIds.length}
				icon={<Icon icon="bi:trash-fill" />}
				onClick={onBatchDelete}
			>
				Delete selected ({selectedIds.length})
			</Button>
		</PanelFooter>
	);
}

// ---Dependencies
import React from "react";
import { useAppLogicStore } from "src/store/appLogic";
import { useSelection } from "src/utils/hooks/useSelection";
import { PanelTitle } from "../common/PanelTitle/PanelTitle";
import { usePanelActions } from "../usePanelActions";
import { GptCard } from "./GptCard/GptCard";
import { GptFooter } from "./GptFooter/GptFooter";
// ---Styles
import style from "./Gpts.module.scss";

/**
 * Gpts Component:  Descripción del comportamiento...
 */
export function Gpts() {
	// -----------------------CONSTS, HOOKS, STATES
	const { GPTs, selectedGpt } = useAppLogicStore();
	const { selectedIds, isSelected, toggleSelectAll, toggleSelectOne } =
		useSelection(GPTs);
	const {
		onClickGpt,
		onBatchDeleteGpt,
		onCreateGpt,
		onDeleteGpt,
		onEditGpt,
		onMoveGpt,
	} = usePanelActions(selectedIds);

	// -----------------------MAIN METHODS
	// -----------------------AUX METHODS
	// -----------------------RENDER
	return (
		<div className={style["Gpts"]}>
			<PanelTitle
				title="My GPTs"
				icon="carbon:area-custom"
				toggleSelectAll={toggleSelectAll}
			/>
			{GPTs.map((e, i) => (
				<GptCard
					key={e.id}
					{...e}
					onClickGpt={onClickGpt}
					isActive={selectedGpt === e.id}
					isFirst={i === 0}
					isLast={i === GPTs.length - 1}
					isCheckSelected={isSelected(e.id)}
					toggleSelectOne={toggleSelectOne}
					onDelete={onDeleteGpt}
					onEditGpt={onEditGpt}
					onMoveGpt={onMoveGpt}
				/>
			))}
			<GptFooter
				selectedIds={selectedIds}
				onBatchDeleteGpt={onBatchDeleteGpt}
				onCreateGpt={() => onCreateGpt(null)}
			/>
		</div>
	);
}

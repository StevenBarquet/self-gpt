// ---Dependencies
import { Icon } from "@iconify/react";
import { Input } from "antd";
import type { Conversation } from "src/database/Conversations/definitions";
import { useAppLogicStore } from "src/store/appLogic";
import { useSupabase } from "src/utils/app/useSupabase";
import { swalApiConfirm } from "src/utils/functions/alertUtils";
import type { WithId } from "src/utils/functions/typesUtils";
import { useSelection } from "src/utils/hooks/useSelection";
import { PanelTitle } from "../common/PanelTitle/PanelTitle";
import { usePanelActions } from "../usePanelActions";
import { ChatCard } from "./ChatCard/ChatCard";
import { ChatFooter } from "./ChatFooter/ChatFooter";
// ---Styles
import style from "./Chats.module.scss";

/**
 * Chats Component: Conversaciones fijadas arriba (con scroll propio) y el historial debajo.
 * Ambas listas conservan el orden por fecha de uso que trae `Conversations`.
 */
export function Chats() {
	// -----------------------CONSTS, HOOKS, STATES
	const { Conversations, selectedConversation, GPTs, update } =
		useAppLogicStore();
	const userConversations = Conversations.filter((e) => !e.gpt_only); // Filtramos por conversaciones de usuario (No las de GPT)
	const pinnedConversations = userConversations.filter((e) => e.pinned);
	const historyConversations = userConversations.filter((e) => !e.pinned);
	const {
		isSelected,
		selectNone,
		toggleSelectAll,
		toggleSelectOne,
		selectedIds,
	} = useSelection(historyConversations); // "History" selecciona todo menos las fijadas

	const {
		onClickConversation,
		onBatchDeleteConversations,
		onRenameConversation,
		onTogglePinConversation,
	} = usePanelActions(selectedIds, selectNone);
	const { deleteConversation } = useSupabase();

	const onGetGpt = (id: string) => {
		const result = GPTs.find((e) => e.id === id);

		return result;
	};

	const onDelete = (id: string) => {
		swalApiConfirm({
			callback: async () => {
				update({ mainScreen: "empty" });
				await deleteConversation(id);
			},
			successMsg: "Chat deleted successfully",
		});
	};
	// -----------------------MAIN METHODS
	// -----------------------AUX METHODS
	function renderCard(conversation: WithId<Conversation>) {
		return (
			<ChatCard
				key={conversation.id}
				{...conversation}
				onClickConversation={onClickConversation}
				onDelete={onDelete}
				onRename={onRenameConversation}
				onTogglePin={onTogglePinConversation}
				isActive={selectedConversation === conversation.id}
				onGetGpt={onGetGpt}
				isCheckSelected={isSelected(conversation.id)}
				toggleSelectOne={toggleSelectOne}
			/>
		);
	}
	// -----------------------RENDER
	return (
		<div className={style.Chats}>
			{/* Maqueta: la búsqueda aún no filtra */}
			<div className="search">
				<Input
					placeholder="Search conversations..."
					prefix={<Icon icon="mdi:magnify" />}
					allowClear
				/>
			</div>
			{!!pinnedConversations.length && (
				<section className="pinned">
					<PanelTitle title="Pinned" icon="mdi:pin" />
					<div className="pinnedList">
						{pinnedConversations.map(renderCard)}
					</div>
				</section>
			)}
			<PanelTitle
				title="History"
				icon="mdi:history"
				toggleSelectAll={toggleSelectAll}
			/>
			{historyConversations.map(renderCard)}
			<ChatFooter
				selectedIds={selectedIds}
				onBatchDelete={onBatchDeleteConversations}
			/>
		</div>
	);
}

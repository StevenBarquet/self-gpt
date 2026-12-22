// ---Dependencies
import { Icon } from "@iconify/react";
import { Input } from "antd";
import type { KeyboardEvent } from "react";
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
import { SearchResultCard } from "./SearchResultCard/SearchResultCard";
import { CHAT_SEARCH_INPUT_ID, useChatSearch } from "./useChatSearch";
// ---Styles
import style from "./Chats.module.scss";

const SHORTCUT_LABEL = /Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘K" : "Ctrl K";

/**
 * Chats Component: Conversaciones fijadas arriba (con scroll propio) y el historial debajo.
 * Ambas listas conservan el orden por fecha de uso que trae `Conversations`.
 * Con búsqueda activa se reemplazan por coincidencias de nombre y de contenido.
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
		onOpenSearchResult,
	} = usePanelActions(selectedIds, selectNone);
	const { deleteConversation } = useSupabase();
	const search = useChatSearch(userConversations);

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
	function renderCard(conversation: WithId<Conversation>, highlight?: string) {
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
				highlight={highlight}
			/>
		);
	}

	function onSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
		if (event.key !== "Escape") return;
		search.clear();
		event.currentTarget.blur();
	}
	// -----------------------RENDER
	return (
		<div className={style.Chats}>
			<div className="search">
				<Input
					id={CHAT_SEARCH_INPUT_ID}
					value={search.query}
					onChange={(e) => search.onChange(e.target.value)}
					onKeyDown={onSearchKeyDown}
					placeholder="Search conversations and messages..."
					prefix={<Icon icon="mdi:magnify" />}
					suffix={!search.query && <kbd>{SHORTCUT_LABEL}</kbd>}
					allowClear
				/>
			</div>
			{search.isActive ? (
				<>
					<PanelTitle
						title={`Conversations · ${search.nameMatches.length}`}
						icon="mdi:forum-outline"
					/>
					{search.nameMatches.map((e) => renderCard(e, search.trimmedQuery))}

					{search.searchesMessages && (
						<>
							<PanelTitle
								title={
									search.isSearchingMessages
										? "Messages · searching..."
										: `Messages · ${search.messageMatches.length}`
								}
								icon="mdi:text-search"
							/>
							{search.messageMatches.map(({ result, conversation }) => (
								<SearchResultCard
									key={result.message_id}
									result={result}
									conversation={conversation}
									gpt={onGetGpt(conversation.gpt_base)}
									onOpen={onOpenSearchResult}
								/>
							))}
						</>
					)}

					{search.hasNoResults && (
						<p className="searchEmpty">
							No results for “{search.trimmedQuery}”
						</p>
					)}
				</>
			) : (
				<>
					{!!pinnedConversations.length && (
						<section className="pinned">
							<PanelTitle title="Pinned" icon="mdi:pin" />
							<div className="pinnedList">
								{pinnedConversations.map((e) => renderCard(e))}
							</div>
						</section>
					)}
					<PanelTitle
						title="History"
						icon="mdi:history"
						toggleSelectAll={toggleSelectAll}
					/>
					{historyConversations.map((e) => renderCard(e))}
				</>
			)}
			<ChatFooter
				selectedIds={selectedIds}
				onBatchDelete={onBatchDeleteConversations}
			/>
		</div>
	);
}

import type { ICreateGptInit } from "src/pages/Home/HomeCont/CreateGpt/useCreateGptForm";
import { useAppInfoStore } from "src/store/appInfo";
import { useAppLogicStore } from "src/store/appLogic";
import { usePreferencesStore } from "src/store/preferences";
import { useSupabase } from "src/utils/app/useSupabase";
import { swalApiConfirm, swalPromptText } from "src/utils/functions/alertUtils";
import { getMessagePage } from "src/utils/functions/paginationUtils";

export function usePanelActions(
	selectedIds: string[],
	selectNone?: () => void,
) {
	// -----------------------CONSTS, HOOKS, STATES
	const { update, GPTs, Conversations } = useAppLogicStore();
	const {
		deleteGpt,
		batchDeleteGpt,
		batchDeleteConversations,
		getGpt,
		updateGpt,
		populateGpts,
		updateConversation,
	} = useSupabase();
	const {
		toggleCollapsed,
		isMobile,
		menuCollapsed,
		update: updateAppInfo,
	} = useAppInfoStore();
	const { update: updatePreferences } = usePreferencesStore();

	// -----------------------MAIN METHODS
	// -----------------------AUX METHODS
	function onClickGpt(id: string) {
		const gpt = GPTs.find((e) => e.id === id);
		update({
			mainScreen: "gptConversation",
			selectedModel: gpt?.default_model,
			selectedGpt: id,
			selectedConversation: undefined, // Limpia previa conversación seleccionada
			panelTab: "gpts", // Swichea a la tab del panel "gpts"
			aiAnswer: "", // Limpia la última respuesta del chat
		});
		updatePreferences({ lastConversation: undefined });
		if (isMobile) toggleCollapsed();
	}

	async function onEditGpt(id: string) {
		const gpt = await getGpt(id);
		if (!gpt) throw new Error("GPT not found");
		onCreateGpt(null, {
			gptId: gpt.id,
			icon: gpt.icon,
			name: gpt.name,
			default_model: gpt.default_model,
			description: gpt.description,
			context: JSON.stringify(
				gpt.original_context.map((e) => ({ role: e.role, content: e.content })),
				null,
				2,
			),
		});
	}

	/** Intercambia el timestamp con el vecino: la lista de GPTs se ordena por timestamp descendente */
	async function onMoveGpt(id: string, direction: "up" | "down") {
		const currentIndex = GPTs.findIndex((e) => e.id === id);
		const gpt = GPTs[currentIndex];
		const neighbor = GPTs[currentIndex + (direction === "up" ? -1 : 1)];
		if (!gpt || !neighbor) return;

		updateAppInfo({ blockingMsg: "Reordering..." });
		try {
			await Promise.all([
				updateGpt(gpt.id, { timestamp: neighbor.timestamp }),
				updateGpt(neighbor.id, { timestamp: gpt.timestamp }),
			]);
			await populateGpts();
		} finally {
			updateAppInfo({ blockingMsg: null });
		}
	}

	function onClickConversation(id: string) {
		const conversation = Conversations.find((e) => e.id === id);
		const gpt = GPTs.find((e) => e.id === conversation?.gpt_base);

		update({
			mainScreen: "chat",
			selectedModel: gpt?.default_model,
			selectedGpt: undefined,
			selectedConversation: id, // Limpia previa conversación seleccionada
			panelTab: "chats", // Swichea a la tab del panel "chats"
			aiAnswer: "", // Limpia la última respuesta del chat
		});
		updatePreferences({ lastConversation: id });
		if (isMobile && !menuCollapsed) toggleCollapsed();
	}
	async function onRenameConversation(id: string) {
		const conversation = Conversations.find((e) => e.id === id);
		const name = await swalPromptText({
			title: "Rename conversation",
			initialValue: conversation?.name,
		});
		if (!name || name === conversation?.name) return;
		await updateConversation(id, { name });
	}

	async function onTogglePinConversation(id: string) {
		const conversation = Conversations.find((e) => e.id === id);
		const pinned = !conversation?.pinned;
		const save = async () => {
			updateAppInfo({ blockingMsg: pinned ? "Pinning..." : "Unpinning..." });
			try {
				await updateConversation(id, { pinned });
			} finally {
				updateAppInfo({ blockingMsg: null });
			}
		};

		if (pinned) {
			await save();
			return;
		}
		await swalApiConfirm({
			callback: save,
			confirmMsg: "This conversation will move back to History",
			fireSuccess: false,
		});
	}

	/** Abre la conversación de un resultado de búsqueda en la página donde está el mensaje */
	function onOpenSearchResult(conversationId: string, messageId: string) {
		const { selectedConversation, allMessages, pageSize } =
			useAppLogicStore.getState();
		// Misma conversación: no se recarga, así que se cambia de página directo
		if (selectedConversation === conversationId && allMessages) {
			const page = getMessagePage(allMessages, messageId, pageSize);
			if (page) update({ currentPage: page });
			if (isMobile && !menuCollapsed) toggleCollapsed();
			return;
		}
		update({ focusMessageId: messageId });
		onClickConversation(conversationId);
	}

	function onCreateGpt(_clickEvent: any, createGptInit?: ICreateGptInit) {
		update({
			mainScreen: "gptCreate",
			selectedGpt: undefined,
			selectedConversation: undefined,
			aiAnswer: "",
			createGptInit,
		});
		updatePreferences({ lastConversation: undefined });
		if (isMobile) toggleCollapsed();
	}
	const onDeleteGpt = (id: string) => {
		swalApiConfirm({
			callback: async () => {
				update({ mainScreen: "empty" });
				await deleteGpt(id);
			},
			successMsg: "GPT deleted successfully",
		});
	};

	const onBatchDeleteGpt = () => {
		swalApiConfirm({
			callback: async () => {
				await batchDeleteGpt(selectedIds);
				selectNone?.();
			},
			successMsg: "Selection deleted successfully",
		});
	};

	const onBatchDeleteConversations = () => {
		swalApiConfirm({
			callback: async () => {
				await batchDeleteConversations(selectedIds);
				selectNone?.();
			},
			successMsg: "Selection deleted successfully",
		});
	};

	// -----------------------HOOK DATA
	return {
		onClickGpt,
		onClickConversation,
		onCreateGpt,
		onDeleteGpt,
		onBatchDeleteGpt,
		onEditGpt,
		onMoveGpt,
		onBatchDeleteConversations,
		onRenameConversation,
		onTogglePinConversation,
		onOpenSearchResult,
	};
}

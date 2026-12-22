import { create, type StateCreator } from "zustand";
import { devtools } from "zustand/middleware";

// Store aparte para que cada tecla re-renderice solo ChatInput: si el borrador viviera en AiProvider
// o en appLogic, cada tecla re-renderizaría toda la app.
interface State {
	draft: string; // Texto del input del chat
}

const initialState: State = {
	draft: "",
};

export interface ChatDraftStore extends State {
	update: (data: Partial<State>) => void;
	set: (data: State) => void;
	reset: () => void;
	setDraft: (draft: string) => void;
}

const actions: StateCreator<ChatDraftStore> = (set) => ({
	...initialState,
	update: (data) => set((state) => ({ ...state, ...data })),
	set: (data) => set(() => data),
	reset: () => set(() => initialState),
	setDraft: (draft) => set((state) => ({ ...state, draft })),
});

// ------------BOILERPLATE-----

export const useChatDraftStore = create<ChatDraftStore>()(
	devtools(actions, { name: "ChatDraft" }),
);

export type Conversation = {
	pinned?: boolean; // Fijada en la sección superior del panel (DB: NOT NULL DEFAULT false)
	gpt_only: boolean; // true si es una conversación que solo almacena mensajes de contexto (para gpts)
	name?: string; // Solo existe si es una conversacion de usuario
	gpt_base: string; // foreign key to GPTs
	timestamp: string; // Date.toIsoString()
};

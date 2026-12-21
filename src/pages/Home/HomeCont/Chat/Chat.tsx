// ---Dependencies
import { useContext } from 'react';
// ---Components
import { Spinner } from 'src/common/Spinner/Spinner';
import { AiContext } from 'src/providers/AiProvider/AiProvider';
import { Answer } from './Answer/Answer';
import { ChatInput } from './ChatInput/ChatInput';
import { ChatStart } from './ChatStart/ChatStart';
import { Question } from './Question/Question';
// ---Config
import { useAppLogicStore } from 'src/store/appLogic';
// ---Styles
import style from './Chat.module.scss';

export function Chat() {
  // -----------------------CONSTS, HOOKS, STATES
  const { chatCtlr, aiCtlr } = useContext(AiContext);
  const { isLoading, reloadChatMsgs, messages } = chatCtlr;
  const {
    inputCtlr,
    ondAsk,
    sdkLoading,
    chatLoading,
    stopGeneration,
    aiAnswer,
    ctxCtlr,
    onEditQuestion,
    cancelEdit,
    editingMessageRef,
    forkingMessageRef,
    onForkQuestion,
    cancelFork,
  } = aiCtlr;

  const { GPTs, selectedGpt, mainScreen } = useAppLogicStore();
  const currentGpt = mainScreen === 'gptConversation' ? GPTs.find((g) => g.id === selectedGpt) : undefined;
  const showSplash = currentGpt && (!messages || messages.length === 0) && !aiAnswer;

  // -----------------------MAIN METHODS
  // -----------------------AUX METHODS
  // -----------------------RENDER
  return (
    <div className={style['Chat']}>
      {isLoading ? (
        <Spinner displayMessage={'Cargando...'} />
      ) : (
        <>
          {showSplash ? (
            <ChatStart gpt={currentGpt} />
          ) : (
            <>
              {messages?.map((e, i) =>
                e.role === 'assistant' ? (
                  <Answer reloadChatMsgs={reloadChatMsgs} message={e} key={`$answer-${i}`} />
                ) : (
                  <Question
                    reloadChatMsgs={reloadChatMsgs}
                    key={`$Question-${i}`}
                    message={e}
                    onEdit={onEditQuestion}
                    onFork={onForkQuestion}
                  />
                ),
              )}
              <Answer reloadChatMsgs={reloadChatMsgs} aiAnswer={aiAnswer} key='answer-ai' />
            </>
          )}
        </>
      )}
      <ChatInput
        ctxCtlr={ctxCtlr}
        {...inputCtlr}
        stopGeneration={stopGeneration}
        sdkLoading={sdkLoading}
        chatLoading={chatLoading}
        ondAsk={ondAsk}
        cancelEdit={cancelEdit}
        editingMessageRef={editingMessageRef}
        forkingMessageRef={forkingMessageRef}
        cancelFork={cancelFork}
      />
    </div>
  );
}

import { LuCornerDownLeft } from "react-icons/lu";

const ChatSection = ({
  groqPrompt,
  groqResponse,
  chatHistory,
  chatInput,
  setChatInput,
  isChatLoading,
  followUpCount,
  sendFollowUp,
  textareaRef,
}) => {
  return (
    <div>
      <h1 className="flex items-center text-2xl font-bold pr-7 pt-8">
        <img src="./puzzle.png" className="inline mr-3 size-7 mb-1" /> What is
        it?
      </h1>
      <hr className="h-px md:w-4/5 my-2 bg-gray-200 border-0 dark:bg-gray-700" />
      {groqPrompt && (
        <p className="text-xs text-gray-500 font-mono mt-3 mb-2">
          &rarr; {groqPrompt}
        </p>
      )}
      {chatHistory.length > 0 && (
        <div className="md:w-4/5 flex flex-col gap-3 mb-2">
          {chatHistory.map((msg, i) =>
            msg.role === "assistant" ? (
              <p key={i}>{msg.content}</p>
            ) : i > 0 ? (
              <p key={i} className="text-xs text-gray-500 font-mono">
                &rarr; {msg.content}
              </p>
            ) : null,
          )}
          {isChatLoading && (
            <div className="flex items-center gap-2">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-200 border-t-gray-600" />
              <span className="text-sm text-gray-500">Thinking...</span>
            </div>
          )}
        </div>
      )}
      <div className="md:w-4/5 mt-4">
        {groqResponse && followUpCount >= 4 ? (
          <p className="text-sm text-gray-500 italic">
            Question limit reached.
          </p>
        ) : (
          <div
            className={`flex items-center border rounded-xl ${groqResponse ? "border-gray-300 focus-within:border-gray-400" : "border-gray-200 bg-gray-100 cursor-not-allowed"}`}>
            <textarea
              ref={textareaRef}
              rows={1}
              value={chatInput}
              disabled={!groqResponse}
              onChange={(e) => {
                setChatInput(e.target.value);
                e.target.style.height = "auto";
                e.target.style.height = e.target.scrollHeight + "px";
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendFollowUp();
                }
              }}
              placeholder={
                groqResponse
                  ? "Ask any follow up questions here."
                  : "Upload an image to start a conversation."
              }
              className="flex-1 text-xs font-mono text-black placeholder-gray-500 px-3 py-2.5 outline-none resize-none overflow-hidden bg-transparent leading-tight disabled:cursor-not-allowed disabled:opacity-100"
            />
            {groqResponse && (
              <button
                onClick={sendFollowUp}
                disabled={isChatLoading}
                className="px-2 pb-2.5 self-end text-gray-400 hover:text-gray-600 disabled:opacity-30 text-sm font-mono transition-colors cursor-pointer disabled:cursor-not-allowed">
                <LuCornerDownLeft />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatSection;

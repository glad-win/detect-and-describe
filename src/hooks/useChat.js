import { useState, useRef } from "react";

const callGroq = async (messages) => {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${response.status})`);
  }
  const completion = await response.json();
  return completion.choices[0].message.content;
};

export const useChat = () => {
  const [groqResponse, setGroqResponse] = useState(null);
  const [groqPrompt, setGroqPrompt] = useState(null);
  const [chatHistory, setChatHistory] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [isGroqLoading, setIsGroqLoading] = useState(false);
  const textareaRef = useRef(null);

  const reset = () => {
    setGroqResponse(null);
    setGroqPrompt(null);
    setChatHistory([]);
    setChatInput("");
  };

  const sendInitial = async (predictions) => {
    setIsGroqLoading(true);
    const prompt = `What is a ${predictions[0].className}?`;
    setGroqPrompt(prompt);
    const userMessage = { role: "user", content: prompt };
    try {
      const content = await callGroq([userMessage]);
      setGroqResponse(content);
      setChatHistory([userMessage, { role: "assistant", content }]);
    } catch (error) {
      console.error("Error fetching Groq response:", error);
    } finally {
      setIsGroqLoading(false);
    }
  };

  const followUpCount = chatHistory.filter((m) => m.role === "user").length - 1;

  const sendFollowUp = async () => {
    if (!chatInput.trim() || isChatLoading || followUpCount >= 4) return;
    const userMessage = { role: "user", content: chatInput.trim() };
    const updatedHistory = [...chatHistory, userMessage];
    setChatHistory(updatedHistory);
    setChatInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setIsChatLoading(true);
    try {
      const content = await callGroq(updatedHistory);
      setChatHistory([...updatedHistory, { role: "assistant", content }]);
    } catch (error) {
      console.error("Error fetching Groq response:", error);
    } finally {
      setIsChatLoading(false);
    }
  };

  return {
    groqResponse,
    groqPrompt,
    chatHistory,
    chatInput,
    setChatInput,
    isChatLoading,
    isGroqLoading,
    textareaRef,
    followUpCount,
    sendInitial,
    sendFollowUp,
    reset,
  };
};

import { createContext, useState } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = ({ children }) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  const onSent = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setShowResult(true);
    setRecentPrompt(input);

    const response = await runChat(input);

    setResultData(response);
    setLoading(false);
    setInput("");
  };

  return (
    <Context.Provider
      value={{
        input,
        setInput,
        recentPrompt,
        showResult,
        loading,
        resultData,
        onSent,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export default ContextProvider;

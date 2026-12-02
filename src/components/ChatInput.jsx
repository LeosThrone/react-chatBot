import { useState } from "react";
import { Chatbot } from "supersimpledev";
import "./ChatInput.css";

  function ChatInput({ messages, setMessages }) {
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);

  function storgeInput(event) {
    setInputText(event.target.value);
  }

  async function sendMessage() {
    if (loading || inputText === "") {
      return;
    }

    setLoading(true);
    setInputText("");

    const newMessages = [
      ...messages,
      {
        message: inputText,
        sender: "user",
        id: crypto.randomUUID(),
      },
    ];

    setMessages([
      ...newMessages,
      {
        message: "Loading...",
        sender: "robot",
        id: crypto.randomUUID(),
      },
    ]);

    const response = await Chatbot.getResponseAsync(inputText);

    setMessages([
      ...newMessages,
      {
        message: response,
        sender: "robot",
        id: crypto.randomUUID(),
      },
    ]);

    setLoading(false);
  }

  function keyDown(event) {
    if (event.key === "Enter") {
      sendMessage();
    }

    if (event.key === "Esc" || event.key === "Escape") {
      setInputText("");
    }
  }

  return (
    <div className="inputCont">
      <input
        size="30"
        placeholder="Send a message to Chatbot"
        onChange={storgeInput}
        value={inputText}
        onKeyDown={keyDown}
        className="inputBox"
      />
      <button className="sendBtn" onClick={sendMessage}>
        Send
      </button>
    </div>
  );
}

export default ChatInput;
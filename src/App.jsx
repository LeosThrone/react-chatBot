import { useState, useEffect, useRef } from "react";
import { Chatbot } from "supersimpledev";
import robotImg from "./assets/robot.png";
import userImg from "./assets/user.png";
import "./App.css";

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

function ChatMessage({ message, sender }) {
  return (
    <div className={sender === "user" ? "userMessage" : "robotMessage"}>
      {sender === "robot" && <img src={robotImg} width="50" />}
      <div className="message">{message}</div>
      {sender === "user" && <img src={userImg} width="50" />}
    </div>
  );
}

function ChatMessages({ messages }) {
  const chatMessagesRef = useRef(null);

  useEffect(() => {
    const containerElem = chatMessagesRef.current;
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="chatMessagesCont" ref={chatMessagesRef}>
      {messages.map((message) => (
        <ChatMessage
          message={message.message}
          sender={message.sender}
          key={message.id}
        />
      ))}
    </div>
  );
}

function App() {
  const [messages, setMessages] = useState([
    {
      message: "hello chatbot",
      sender: "user",
      id: "id1",
    },
    {
      message: "Hello! How can I help you?",
      sender: "robot",
      id: "id2",
    },
    {
      message: "what is todays date??",
      sender: "user",
      id: "id3",
    },
    {
      message: "Today is October 26",
      sender: "robot",
      id: "id4",
    },
  ]);

  return (
    <div className="app">
      <ChatMessages messages={messages} />
      <ChatInput messages={messages} setMessages={setMessages} />
    </div>
  );
}

export default App;
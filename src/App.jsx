import { useState } from "react";
import ChatMessages from "./components/ChatMessages";
import ChatInput from "./components/ChatInput";
import "./App.css";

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
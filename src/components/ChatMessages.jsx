import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";
import "./ChatMessages.css";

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

export default ChatMessages;
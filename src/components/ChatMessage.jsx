import robotImg from "../assets/robot.png";
import userImg from "../assets/user.png";
import "./ChatMessage.css";

function ChatMessage({ message, sender }) {
  return (
    <div className={sender === "user" ? "userMessage" : "robotMessage"}>
      {sender === "robot" && <img src={robotImg} width="50" />}
      <div className="message">{message}</div>
      {sender === "user" && <img src={userImg} width="50" />}
    </div>
  );
}

export default ChatMessage;
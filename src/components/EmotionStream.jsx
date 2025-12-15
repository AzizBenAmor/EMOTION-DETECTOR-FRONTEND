import { useWebSocket } from "../hooks/useWebSocket";

export default function EmotionStream() {
  const messages = useWebSocket("ws://localhost:8080");

  return (
    <div>
      <h3>Live Emotions</h3>
      <ul>
        {messages.map((msg, i) => (
          <li key={i}>
            {msg.event === "newEmotion" &&
              `${msg.data.name} (${msg.data.confidence})`}
          </li>
        ))}
      </ul>
    </div>
  );
}

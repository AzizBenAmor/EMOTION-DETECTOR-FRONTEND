import { useState } from "react";
import { startSession, stopSession } from "../api/api";

export default function SessionControls({ currentSession, onRefresh }) {
  const [userId, setUserId] = useState("");

  const handleStart = async () => {
    if (!userId) return alert("Enter user_id");
    await startSession(userId);
    setUserId("");
    onRefresh();
  };

  const handleStop = async () => {
    if (!currentSession) return;
    await stopSession(currentSession);
    onRefresh();
  };

  return (
    <div>
      <h3>Session Controls</h3>

      <input
        placeholder="user_id"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
      />

      <button onClick={handleStart}>Start Session</button>
      <button onClick={handleStop} disabled={!currentSession}>
        Stop Session
      </button>
    </div>
  );
}

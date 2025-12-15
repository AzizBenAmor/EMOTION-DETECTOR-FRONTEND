const API_URL = "http://localhost:3000/api";

export async function startSession(user_id) {
  const res = await fetch(`${API_URL}/sessions/start`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id }),
  });
  return res.json();
}

export async function stopSession(session_id) {
  const res = await fetch(`${API_URL}/sessions/stop`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id }),
  });
  return res.json();
}

export async function getActiveSessions() {
  const res = await fetch(`${API_URL}/sessions/active`);
  return res.json();
}

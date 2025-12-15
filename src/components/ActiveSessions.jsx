export default function ActiveSessions({ sessions, current }) {
  return (
    <div>
      <h3>Active Sessions</h3>
      <ul>
        {sessions.map((s) => (
          <li key={s.session_id}>
            {s.session_id} — User: {s.user_id}
            {current === s.session_id && " (CURRENT)"}
          </li>
        ))}
      </ul>
    </div>
  );
}

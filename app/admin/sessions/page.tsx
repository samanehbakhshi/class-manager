import { getSessions } from "@/src/features/sessions/api/getSessions";
import { requireAdmin } from "@/src/lib/auth/requireAdmin";

export default async function SessionsPage() {
  await requireAdmin();

  const sessions = await getSessions();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Sessions</h1>

      {sessions.length === 0 && <p>هیچ جلسه‌ای وجود ندارد.</p>}

      {sessions.map((session) => (
        <div key={session.id} className="border rounded p-4">
          <h2>{session.class?.name}</h2>

          <p>Session: {session.session_number}</p>

          <p>Date: {session.session_date}</p>

          <p>Status: {session.status}</p>
        </div>
      ))}
    </div>
  );
}

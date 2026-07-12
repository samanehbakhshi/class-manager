import { getSessions } from "@/src/features/sessions/api/getSessions";
import EditSessionButton from "@/src/features/sessions/components/EditSessionButton";
import { requireAdmin } from "@/src/lib/auth/requireAdmin";
import DeleteSessionButton from "../../../src/features/sessions/components/DeleteSessionButton";

export default async function SessionsPage() {
  await requireAdmin();

  const sessions = await getSessions();

  return (
    <div className="space-y-4 text-black">
      <h1 className="text-2xl font-bold">Sessions</h1>

      {sessions.length === 0 && <p>هیچ جلسه‌ای وجود ندارد.</p>}

      {sessions.map((session) => (
        <div key={session.id} className="border rounded p-4">
          <h2>{session.class?.name}</h2>

          <p>Session: {session.session_number}</p>

          <p>Date: {session.session_date}</p>

          <p>Status: {session.status}</p>
          <EditSessionButton id={session.id}/>
          <DeleteSessionButton id={session.id} />
        </div>
      ))}
    </div>
  );
}

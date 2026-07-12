import { getClasses } from "@/src/features/classes/api/getClasses";
import SessionForm from "@/src/features/sessions/components/SessionForm";
import { requireAdmin } from "@/src/lib/auth/requireAdmin";

export default async function NewSessionPage() {
    await requireAdmin();

  const classes = await getClasses();

  return <SessionForm classes={classes} />;
}

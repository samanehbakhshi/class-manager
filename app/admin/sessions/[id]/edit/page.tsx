import { getClasses } from "@/src/features/classes/api/getClasses";
import { getSessionById } from "@/src/features/sessions/api/getSessionById";
import SessionForm from "@/src/features/sessions/components/SessionForm";
import { requireAdmin } from "@/src/lib/auth/requireAdmin";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditSessionPage({ params }: Props) {
  await requireAdmin();

  const { id } = await params;

  const session = await getSessionById(id);
  const classes = await getClasses();

  return <SessionForm defaultValues={session} classes={classes} isEdit />;
}

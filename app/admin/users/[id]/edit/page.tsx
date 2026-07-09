import { getUserById } from "@/src/features/users/api/getUserById";
import UserForm from "@/src/features/users/components/UserForm";
interface Props {
  params: Promise<{
    id: string;
  }>;
}
export default async function EditUser({ params }: Props) {
  const { id } = await params;

  const user = await getUserById(id);
console.log(user)
  return <UserForm defaultValues={user} mode="edit" />;
}

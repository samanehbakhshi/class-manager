import { getUsers } from "@/src/features/users/api/getUsers";
import DeleteUserButton from "@/src/features/users/components/DeleteUserButton";
import { requireAdmin } from "@/src/lib/auth/requireAdmin";
import EditUser from "./[id]/edit/page";
import EditUserButton from "@/src/features/users/components/EditUserButton";


export default async function UsersPage() {
    await requireAdmin();
  const users = await getUsers();

  return (
    <div>
      <h1>Users</h1>

      {users.length === 0 && <p>هیچ کاربری یافت نشد.</p>}
      {users.map((user) => (
        <div key={user.id} className="text-black flex gap-18">
          {user.first_name} {user.last_name} - {user.role}
          <DeleteUserButton id={user.id}/>
          <EditUserButton id={user.id}/>
        </div>
      ))}
    </div>
  );
}

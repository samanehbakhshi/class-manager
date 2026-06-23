import { getUsers } from "@/src/features/users/api/getUsers";
import { requireAdmin } from "@/src/lib/auth/requireAdmin";


export default async function UsersPage() {
    await requireAdmin();
  const users = await getUsers();

  return (
    <div>
      <h1>Users</h1>

      {users.map((user) => (
        <div key={user.id}>
          {user.first_name} {user.last_name} - {user.role}
        </div>
      ))}
      {users.length === 0 && <p>هیچ کاربری یافت نشد.</p>}
    </div>
  );
}

import { getClasses } from "@/src/features/classes/api/getClasses";
import DeleteClassButton from "@/src/features/classes/components/DeleteClassButton";
import EditClassButton from "@/src/features/classes/components/EditClassButton";
import { requireAdmin } from "@/src/lib/auth/requireAdmin";

export default async function ClassesPage() {
  await requireAdmin();

  const classes = await getClasses();

  return (
    <div className="space-y-4 text-black">
      <h1 className="text-2xl font-bold">Classes</h1>

      {classes.length === 0 && <p>No classes found.</p>}

      {classes.map((item) => (
        <div key={item.id} className="border rounded p-4">
          <h2>{item.name}</h2>

          <p>{item.subject}</p>

          <p>{item.grade}</p>

          <p>
            Teacher:{" "}
            {item.teacher
              ? `${item.teacher.first_name} ${item.teacher.last_name}`
              : "-"}
          </p>
            <EditClassButton id={item.id}/>
              <DeleteClassButton id={item.id}/>
        </div>
      ))}
    </div>
  );
}

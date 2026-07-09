"use client";

import { redirect } from "next/navigation";
import { useState } from "react";
import { UserFormValues } from "../validation";
import { updateUser } from "../api/updateUser";
import { createUser } from "../api/createUser";

interface UserFormProps {
  defaultValues?: UserFormValues;
  mode?: "create" | "edit";
}

export default function UserForm({
  defaultValues,
  mode = "create",
}: UserFormProps) {
  const [form, setForm] = useState({
    first_name: defaultValues?.first_name ?? "",
    last_name: defaultValues?.last_name ?? "",
    email: defaultValues?.email ?? "",
    password: "",
    role: defaultValues?.role ?? "student",
  });

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    console.log(form);
    if (mode === "create") {
      // Post
      await createUser(form);
    } else {
      // Patch
      await updateUser(defaultValues!.id as string, form);
    }
    redirect("/admin/users");
  }

  return (
    <form
      onSubmit={submit}
      className="space-y-4 flex flex-col gap-18 text-black"
    >
      <input
        placeholder="First name"
        value={form.first_name}
        onChange={(e) =>
          setForm({
            ...form,
            first_name: e.target.value,
          })
        }
        className="text-black"
      />

      <input
        placeholder="Last name"
        value={form.last_name}
        onChange={(e) =>
          setForm({
            ...form,
            last_name: e.target.value,
          })
        }
        className="text-black"
      />
      {mode === "create" && (
        <>
          <input
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
          />

          <input
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />
        </>
      )}

      <select
        value={form.role}
        onChange={(e) =>
          setForm({
            ...form,
            role: e.target.value,
          })
        }
      >
        <option value="student">Student</option>

        <option value="teacher">Teacher</option>

        <option value="admin">Admin</option>
      </select>

      <button type="submit">{`${mode === "create" ? "Create" : "edit"}`}</button>
    </form>
  );
}

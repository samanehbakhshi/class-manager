"use client";

import { useState } from "react";

export default  function UserForm() {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    role: "student",
  });

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    console.log(form);
      const response = await fetch("/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      console.log(result);
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <input
        placeholder="First name"
        value={form.first_name}
        onChange={(e) =>
          setForm({
            ...form,
            first_name: e.target.value,
          })
        }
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
      />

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

      <button type="submit">Create</button>
    </form>
  );
}

import { redirect } from "next/navigation";
import { getCurrentUser } from "./getCurrentUser";

export async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  if ( user.role !== "admin") {
    redirect("/");
  }
  return user;
}

import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth-server";

// Someone who is already signed in should never see the login form (the admin
// layout would show the full sidebar next to it). Send them to the dashboard.
export const dynamic = "force-dynamic";

export default async function AdminLoginLayout({ children }) {
  let session = null;
  try {
    session = await getSession();
  } catch (err) {
    console.error("[AdminLoginLayout] getSession() failed, showing login form:", err);
  }
  if (session) redirect("/admin/dashboard");
  return <>{children}</>;
}

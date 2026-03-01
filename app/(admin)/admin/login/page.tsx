import LoginClient from "@/components/admin/LoginClient";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export const metadata = { title: "Login Admin" };

export default async function LoginPage() {
  const session = await auth();
  if (session?.user) redirect("/admin");

  return (
    <div className="min-h-screen bg-muted flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-4">
            <span className="text-white font-bold text-2xl">S</span>
          </div>
          <h1 className="text-xl font-bold text-foreground">Setda Badung</h1>
          <p className="text-sm text-muted-foreground mt-1">Panel Administrasi</p>
        </div>
        <LoginClient />
      </div>
    </div>
  );
}

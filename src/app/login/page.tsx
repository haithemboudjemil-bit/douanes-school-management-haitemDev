import { redirect } from "next/navigation";
import { LoginForm } from "@/components/login-form";
import { getSession } from "@/lib/auth";

export default async function LoginPage() {
  // Check if user is already logged in
  const session = await getSession();

  // If logged in, redirect to system setup
  if (session) {
<<<<<<< HEAD
    redirect("/");
=======
    redirect("/system-setup");
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">تسجيل الدخول</h1>
          <p className="mt-2 text-muted-foreground">
            قم بتسجيل الدخول للوصول إلى لوحة التحكم
          </p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}

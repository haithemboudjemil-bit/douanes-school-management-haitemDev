import { Button } from "@/components/ui/button";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

export default async function SystemSetupPage() {
  // Check if user is logged in
  const session = await getSession();

  // If not logged in, redirect to login
  if (!session) {
    redirect("/login");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">إعداد النظام</h1>
          <p className="mt-2 text-muted-foreground">
            مرحباً {session.username}، قم بإعداد النظام الخاص بك
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Placeholder for system setup options */}
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">إعدادات عامة</h2>
            <p className="text-muted-foreground">
              قم بتكوين الإعدادات العامة للنظام
            </p>
            <Button className="mt-4">تكوين</Button>
          </div>

          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">إدارة المستخدمين</h2>
            <p className="text-muted-foreground">
              إضافة وإدارة حسابات المستخدمين
            </p>
            <Button className="mt-4">إدارة</Button>
          </div>
        </div>
      </div>
    </main>
  );
}

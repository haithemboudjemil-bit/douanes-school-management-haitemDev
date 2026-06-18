import { redirect } from "next/navigation";
import { AdminSetupForm } from "@/components/admin-setup-form";
import { checkIfAdminExists } from "@/lib/admin";

export default async function SetupPage() {
  // Check if any admin already exists
  const adminExists = await checkIfAdminExists();

  // If admin exists, redirect to home page
  if (adminExists) {
    redirect("/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">إعداد التطبيق</h1>
          <p className="mt-2 text-muted-foreground">
            قم بإنشاء حساب المسؤول للبدء
          </p>
        </div>
        <AdminSetupForm />
      </div>
    </main>
  );
}

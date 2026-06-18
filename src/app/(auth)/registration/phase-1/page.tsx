import { Button } from "@/components/ui/button";
import { getSession } from "@/lib/auth";
import { hasPermission } from "@/lib/auth-utils";
import { PERMISSIONS } from "@/lib/constants";
import Link from "next/link";
import { redirect } from "next/navigation";
import React from "react";
import { RegistrationValidation } from "./registration-validation";

export default async function page() {
  const session = await getSession();

  if (!hasPermission(session, PERMISSIONS.REGISTRATION_PHASE_ONE))
    redirect("/");

  return (
    <main className="p-4 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          التحقق من التسجيلات - المرحلة الأولى
        </h1>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/">الصفحة الرئيسية</Link>
          </Button>
        </div>
      </div>
      <RegistrationValidation />
    </main>
  );
}

import { redirect } from "next/navigation";
import { hasPermission } from "@/lib/auth-utils";
import { PERMISSIONS } from "@/lib/constants";
import { getSession } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CreateTraining } from "@/app/(auth)/trainings/create-training";

export default async function CreateTrainingPage() {
  const session = await getSession();

  // Check if user has permission to create training
  if (!hasPermission(session, PERMISSIONS.VIEW_USER)) redirect("/");

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">إنشاء دورة تدريبية جديدة</h1>
        <Button asChild>
          <Link href="/trainings">إدارة الدورات</Link>
        </Button>
      </div>
      <CreateTraining />
    </div>
  );
}

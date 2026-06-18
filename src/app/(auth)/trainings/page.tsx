import { ManageTrainings } from "@/app/(auth)/trainings/manage-trainings";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ManagePage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">إدارة الدورات التدريبية</h1>
        <Button asChild>
          <Link href="/trainings/create">إنشاء دورة جديدة</Link>
        </Button>
      </div>
      <ManageTrainings />
    </div>
  );
}

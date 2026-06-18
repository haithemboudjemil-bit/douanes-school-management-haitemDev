import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ManageTraining } from "./manage-training";

export default async function StudentsPage({
  params,
}: {
  params: { slug: string };
}) {
  const trainingId = Number((await params).slug);
  return (
    <main className="container mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">إضافة المتربصين والمستندات</h1>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/trainings/create">إنشاء دورة جديدة</Link>
          </Button>
          <Button asChild>
            <Link href="/trainings">إدارة الدورات</Link>
          </Button>
        </div>
      </div>
      <ManageTraining trainingId={trainingId} />
    </main>
  );
}

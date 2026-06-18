"use client";

import { DataTable } from "@/components/ui/data-table";
import { columns } from "./interns-table-columns";

export function InternsTable({ interns }: { interns: Partial<Intern>[] }) {
  return (
    <DataTable
      columns={columns}
      data={interns}
      emptyMessage="لا يوجد متربصين"
      searchPlaceholder="ابحث عن متربص"
      pageSize={10}
      dir="rtl"
    />
  );
}

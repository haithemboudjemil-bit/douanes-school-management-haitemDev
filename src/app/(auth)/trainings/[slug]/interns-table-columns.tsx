import { ColumnDef } from "@tanstack/react-table";

export const columns: ColumnDef<Partial<Intern>>[] = [
  {
    header: "#",
    cell: ({ row }) => row.index + 1,
  },
  {
    accessorKey: "firstname",
    header: "الاسم",
  },
  {
    accessorKey: "lastname",
    header: "اللقب",
  },
];

"use client";

import { useState } from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Edit, Plus, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { RoleDialog } from "@/app/(auth)/settings/roles/role-dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { hasPermission } from "@/lib/auth-utils";
import { PERMISSIONS } from "@/lib/constants";
import { deleteRole } from "@/actions/roles";
import toast from "react-hot-toast";

export default function RolesTab({
  roles,
  session,
}: {
  roles: Role[];
  session: UserSession;
}) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [data, setData] = useState<Role[]>(roles);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);

  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (roleName: string) => {
    try {
      setIsDeleting(true);
      const result = await deleteRole(roleName);
      if (result.success) {
        setOpen(false);
        setData(data.filter((role) => role.name !== roleName));
        toast.success("تم حذف الدور بنجاح", { id: roleName, duration: 8000 });
      }
    } catch (error) {
      console.error("Failed to delete user:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const columns: ColumnDef<Role>[] = [
    {
      accessorKey: "name",
      header: "الاسم",
      cell: ({ row }) => (
        <div className="font-medium">{row.getValue("name")}</div>
      ),
    },
    {
      accessorKey: "_count.user",
      header: "عدد المستخدمين",
    },
    {
      accessorKey: "permissions",
      header: "الصلاحيات",
      cell: ({ row }) => {
        const permissions: Permission[] = row.getValue("permissions");
        return <div>{permissions.length}</div>;
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const role = row.original;

        return (
          <div className="flex">
            <div
              onClick={() => {
                setEditingRole(role);
                setOpenDialog(true);
              }}
            >
              <Edit className="ml-2 h-4 w-4 text-blue-500 cursor-pointer" />
            </div>
            <AlertDialog open={open} onOpenChange={setOpen}>
              <AlertDialogTrigger>
                <Trash className="ml-2 h-4 w-4 text-destructive cursor-pointer" />
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-right">
                    هل أنت متأكد من حذف هذا الدور؟
                  </AlertDialogTitle>
                  <AlertDialogDescription className="text-right">
                    هذا الإجراء لا يمكن التراجع عنه. سيتم حذف الدور نهائياً من
                    النظام.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel
                    disabled={isDeleting}
                    className="cursor-pointer"
                  >
                    إلغاء
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={(e) => {
                      e.preventDefault();
                      handleDelete(role.name);
                    }}
                    disabled={
                      isDeleting ||
                      !hasPermission(session, PERMISSIONS.DELETE_ROLE)
                    }
                    className="bg-destructive text-white hover:bg-destructive/90 cursor-pointer"
                  >
                    <Trash className="h-4 w-4 text-white" />
                    {isDeleting ? "جاري الحذف..." : "حذف"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        );
      },
    },
  ];

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  const handleSaveRole = (role: Role, oldRoleName?: string) => {
    if (editingRole) {
      // Update existing role
      const data = roles.filter((item) => item.name !== oldRoleName);
      setData([...data, role]);
    } else {
      // Add new role
      setData([...data, role]);
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between pb-4">
        <Input
          placeholder="تصفية الأدوار..."
          value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("name")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        <Button
          onClick={() => {
            setEditingRole(null);
            setOpenDialog(true);
          }}
          disabled={!hasPermission(session, PERMISSIONS.CREATE_ROLE)}
        >
          <Plus className="ml-2 h-4 w-4" />
          إضافة دور
        </Button>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead className="text-right" key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  لم يتم العثور على أدوار.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
          {table.getFilteredRowModel().rows.length} دور/أدوار
        </div>
        <div className="space-x-2 flex flex-row-reverse">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            السابق
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="mr-2"
          >
            التالي
          </Button>
        </div>
      </div>

      <RoleDialog
        open={openDialog}
        onOpenChange={setOpenDialog}
        role={editingRole}
        onSave={handleSaveRole}
        session={session}
      />
    </div>
  );
}

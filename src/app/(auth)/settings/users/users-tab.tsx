"use client";

import { useState } from "react";
import {
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ExpandedState,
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
import { Badge } from "@/components/ui/badge";
import UserDialog from "@/app/(auth)/settings/users/user-dialog";
import { ACCOUNT_STATUS, PERMISSIONS } from "@/lib/constants";
import { hasPermission } from "@/lib/auth-utils";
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
import { deleteUser } from "@/actions/users";
import toast from "react-hot-toast";

type UserWithoutPassword = Omit<User, "password">;

export default function UsersTab({
  users,
  roles,
  session,
}: {
  users: UserWithoutPassword[];
  roles: Role[];
  session: UserSession;
}) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [expanded, setExpanded] = useState<ExpandedState>({});
  const [data, setData] = useState<UserWithoutPassword[]>(users);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<UserWithoutPassword | null>(
    null
  );

  const [filter, setFilter] = useState<string>("");

  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (userId: number) => {
    try {
      setIsDeleting(true);
      const result = await deleteUser(userId);
      if (result.success) {
        setOpen(false);
        setData(data.filter((user) => user.id !== userId));
        toast.success("تم حذف المستخدم بنجاح", {
          id: userId.toString(),
          duration: 8000,
        });
      }
    } catch (error) {
      console.error("Failed to delete user:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const columns: ColumnDef<UserWithoutPassword>[] = [
    {
      accessorKey: "firstname",
      header: "الاسم",
      cell: ({ row }) => (
        <div className="font-medium">{row.getValue("firstname")}</div>
      ),
    },
    {
      accessorKey: "lastname",
      header: "اللقب",
    },
    {
      accessorKey: "username",
      header: "اسم المستخدم",
    },
    {
      accessorKey: "role",
      header: "الدور",
      cell: ({ row }) => {
        const role = (row.getValue("role") as Role).name;

        return <Badge variant="outline">{role}</Badge>;
      },
    },
    {
      accessorKey: "status",
      header: "الحالة",
      cell: ({ row }) => {
        const status = row.getValue("status") as string;

        return (
          <Badge
            variant="outline"
            className={
              status === ACCOUNT_STATUS.ACTIVE
                ? "bg-green-200 text-green-500 border-green-500"
                : "bg-red-200 text-red-500 border-red-500"
            }
          >
            {status}
          </Badge>
        );
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const user = row.original;

        return (
          <div className="flex">
            <div
              onClick={() => {
                setEditingUser(user);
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
                    هل أنت متأكد من حذف هذا المستخدم؟
                  </AlertDialogTitle>
                  <AlertDialogDescription className="text-right">
                    هذا الإجراء لا يمكن التراجع عنه. سيتم حذف المستخدم نهائياً
                    من النظام.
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
                      handleDelete(user.id);
                    }}
                    disabled={
                      isDeleting ||
                      !hasPermission(session, PERMISSIONS.DELETE_USER)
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
    onExpandedChange: setExpanded,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      expanded,
    },
  });

  const handleSaveUser = (user: User) => {
    if (editingUser) {
      // Update existing user
      setData(data.map((item) => (item.id === user.id ? user : item)));
    } else {
      // Add new user
      setData([...data, user]);
    }
  };

  return (
    <div className="w-full" dir="rtl">
      <div className="flex items-center justify-between pb-4">
        <Input
          placeholder="تصفية المستخدمين..."
          value={filter}
          onChange={(event) => {
            table.setGlobalFilter(event.target.value);
            setFilter(event.target.value);
          }}
          className="max-w-sm"
        />
        <Button
          onClick={() => {
            setEditingUser(null);
            setOpenDialog(true);
          }}
          disabled={!hasPermission(session, PERMISSIONS.CREATE_USER)}
          className="cursor-pointer"
        >
          <Plus className="ml-2 h-4 w-4" />
          إضافة مستخدم
        </Button>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id} className="text-right">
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
                  لم يتم العثور على مستخدمين.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
          {table.getFilteredRowModel().rows.length} مستخدم/مستخدمين
        </div>
        <div className="space-x-2 flex flex-row">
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

      <UserDialog
        open={openDialog}
        onOpenChange={setOpenDialog}
        user={editingUser}
        roles={roles}
        onSave={handleSaveUser}
        session={session}
      />
    </div>
  );
}

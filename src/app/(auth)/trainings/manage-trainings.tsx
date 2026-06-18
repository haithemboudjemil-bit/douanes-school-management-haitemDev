"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Edit, Eye, Trash2 } from "lucide-react";
import Link from "next/link";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { getTrainings, deleteTraining } from "@/actions/trainings";
import toast from "react-hot-toast";
import { TRAININGS } from "@/lib/constants";

export function ManageTrainings() {
  const [training, setTraining] = useState<Training[]>([]);
  const [selectedTraining, setSelectedTraining] = useState<Training | null>(
    null
  );
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fetchBootcamps = async () => {
      setIsLoading(true);
      try {
        const data = await getTrainings();
        setTraining(data);
      } catch (error) {
        console.error("Error fetching bootcamps:", error);
        toast.error("حدث خطأ أثناء جلب بيانات الدورات التدريبية");
      } finally {
        setIsLoading(false);
      }
    };

    fetchBootcamps();
  }, []);

  const handleDelete = async (id: number) => {
    setIsDeleting(true);
    try {
      // Create a FormData object
      const formData = new FormData();
      formData.append("id", id.toString());

      // Call the server action
      const result = await deleteTraining(formData);

      if (result?.error) {
        toast.error(result.error);
      } else if (result?.success) {
        setTraining(training.filter((bootcamp) => bootcamp.id !== id));
        setIsDeleteDialogOpen(false);
        toast.success("تم حذف الدورة التدريبية بنجاح");
      }
    } catch (error) {
      console.error("Error deleting bootcamp:", error);
      toast.error("حدث خطأ أثناء حذف الدورة التدريبية");
    } finally {
      setIsDeleting(false);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("ar-DZ");
  };

  const columns: ColumnDef<Training>[] = [
    {
      accessorKey: "type",
      header: () => <div className="text-right">نوع الدورة</div>,
      cell: ({ row }) => (
        <div className="text-right">{row.getValue("type")}</div>
      ),
    },
    {
      accessorKey: "start_date",
      header: () => <div className="text-right">تاريخ البداية</div>,
      cell: ({ row }) => (
        <div className="text-right">
          {formatDate(row.getValue("start_date"))}
        </div>
      ),
    },
    {
      accessorKey: "end_date",
      header: () => <div className="text-right">تاريخ النهاية</div>,
      cell: ({ row }) => (
        <div className="text-right">{formatDate(row.getValue("end_date"))}</div>
      ),
    },
    {
      accessorKey: "_count",
      header: () => <div className="text-right">عدد المتربصين</div>,
      cell: ({ row }) => (
        <div className="text-right">{row.original._count?.interns}</div>
      ),
    },
    {
      id: "actions",
      header: () => <div className="text-right">الإجراءات</div>,
      cell: ({ row }) => (
        <div className="flex gap-2">
          <div
            className="cursor-pointer"
            onClick={() => {
              setSelectedTraining(row.original);
              setIsViewDialogOpen(true);
            }}
          >
            <Eye className="h-4 w-4 text-green-500" />
          </div>
          <Link href={`/trainings/${row.original.id}`}>
            <Edit className="h-4 w-4 text-blue-500" />
          </Link>
          <div
            className="cursor-pointer"
            onClick={() => {
              setSelectedTraining(row.original);
              setIsDeleteDialogOpen(true);
            }}
          >
            <Trash2 className="h-4 w-4 text-red-500" />
          </div>
        </div>
      ),
    },
  ];

  const table = useReactTable({
    data: training,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <>
      <div className="rounded-md border">
        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <p className="text-muted-foreground">جاري تحميل البيانات...</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id} className="text-right">
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="text-right">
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
                    className="h-24 text-center py-8 text-muted-foreground"
                  >
                    لا توجد دورات تدريبية. قم بإنشاء دورة جديدة.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>

      {/* View Bootcamp Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>تفاصيل الدورة التدريبية</DialogTitle>
            <DialogDescription>
              عرض كافة المعلومات المتعلقة بالدورة التدريبية
            </DialogDescription>
          </DialogHeader>

          {selectedTraining && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold mb-2">معلومات الدورة</h3>
                  <div className="space-y-1">
                    <p>
                      <span className="text-muted-foreground">نوع الدورة:</span>{" "}
                      {selectedTraining.type}
                    </p>
                    <p>
                      <span className="text-muted-foreground">
                        تاريخ البداية:
                      </span>{" "}
                      {formatDate(selectedTraining.start_date as Date)}
                    </p>
                    <p>
                      <span className="text-muted-foreground">
                        تاريخ النهاية:
                      </span>{" "}
                      {formatDate(selectedTraining.end_date as Date)}
                    </p>
                    {selectedTraining.type === TRAININGS[0] &&
                      selectedTraining.registration_start_date &&
                      selectedTraining.registration_end_date && (
                        <>
                          <p>
                            <span className="text-muted-foreground">
                              تاريخ بداية التسجيل:
                            </span>{" "}
                            {formatDate(
                              selectedTraining.registration_start_date as Date
                            )}
                          </p>
                          <p>
                            <span className="text-muted-foreground">
                              تاريخ نهاية التسجيل:
                            </span>{" "}
                            {formatDate(
                              selectedTraining.registration_end_date as Date
                            )}
                          </p>
                        </>
                      )}
                    <p>
                      <span className="text-muted-foreground">
                        عدد المتربصين:
                      </span>{" "}
                      {selectedTraining._count?.interns}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">المستندات المطلوبة</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedTraining.documents.map((doc, index) => (
                      <Badge key={index} variant="secondary">
                        {doc}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">مراحل الدورة</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">اسم المرحلة</TableHead>
                      <TableHead className="text-right">
                        تاريخ البداية
                      </TableHead>
                      <TableHead className="text-right">
                        تاريخ النهاية
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedTraining.training_phase?.map((phase) => (
                      <TableRow key={phase.id}>
                        <TableCell>{phase.name}</TableCell>
                        <TableCell>
                          {formatDate(phase.start_date as Date)}
                        </TableCell>
                        <TableCell>
                          {formatDate(phase.end_date as Date)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsViewDialogOpen(false)}
            >
              إغلاق
            </Button>
            <Button asChild>
              <Link href={`/trainings/${selectedTraining?.id}`}>تعديل</Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>تأكيد الحذف</DialogTitle>
            <DialogDescription>
              هل أنت متأكد من رغبتك في حذف هذه الدورة التدريبية؟ لا يمكن التراجع
              عن هذا الإجراء.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDeleteDialogOpen(false)}
            >
              إلغاء
            </Button>
            <Button
              variant="destructive"
              onClick={() =>
                selectedTraining && handleDelete(selectedTraining.id)
              }
            >
              حذف
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

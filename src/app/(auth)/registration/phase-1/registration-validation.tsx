"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Check,
  FileText,
  Upload,
  X,
  CheckCircle,
  AlertCircle,
  Clock,
  FileInput,
  Eye,
} from "lucide-react";
import {
  getTrainingsInRegistration,
  getInternsByTraining,
  updateDocumentValidity,
  validateRegistration,
  uploadDocument,
} from "@/actions/registration-phase-one";
import toast from "react-hot-toast";
import { DataTable } from "@/components/ui/data-table";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";

export function RegistrationValidation() {
  const [trainings, setTrainings] = useState<Training[]>([]);
  const [selectedTraining, setSelectedTraining] = useState<Training | null>(
    null
  );
  const [interns, setInterns] = useState<Partial<Intern>[]>([]);
  const [selectedIntern, setSelectedIntern] = useState<Partial<Intern> | null>(
    null
  );
  const [documents, setDocuments] = useState<InternDocument[]>([]);
  const [requiredDocuments, setRequiredDocuments] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [uploadingDocName, setUploadingDocName] = useState<string | null>(null);

  useEffect(() => {
    const fetchTrainings = async () => {
      setIsLoading(true);
      try {
        const data = await getTrainingsInRegistration();
        setTrainings(data);
        if (data.length > 0) {
          setSelectedTraining(data[0]);
        }
      } catch (error) {
        console.error("Error fetching trainings:", error);
        toast.error("حدث خطأ أثناء جلب بيانات الدورات التدريبية");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrainings();
  }, []);

  useEffect(() => {
    if (selectedTraining) {
      const fetchInterns = async () => {
        setIsLoading(true);
        try {
          const data = await getInternsByTraining(selectedTraining.id);
          setInterns(data);
          setRequiredDocuments(selectedTraining.documents || []);
        } catch (error) {
          console.error("Error fetching interns:", error);
          toast.error("حدث خطأ أثناء جلب بيانات المتدربين");
        } finally {
          setIsLoading(false);
        }
      };

      fetchInterns();
    }
  }, [selectedTraining]);

  const handleSelectIntern = async (intern: Partial<Intern>) => {
    setSelectedIntern(intern);
    setDocuments(intern.documents || []);
  };

  const handleToggleValidity = async (document: InternDocument) => {
    try {
      setIsSaving(true);
      const updatedDocument = { ...document, valid: !document.valid };

      const formData = new FormData();
      formData.append("documentId", document.id.toString());
      formData.append("valid", (!document.valid).toString());

      const result = await updateDocumentValidity(formData);

      if (result.success) {
        setDocuments(
          documents.map((doc) =>
            doc.id === document.id ? { ...doc, valid: !doc.valid } : doc
          )
        );

        toast.success("تم تحديث حالة المستند بنجاح");
      } else {
        toast.error(result.error || "حدث خطأ أثناء تحديث حالة المستند");
      }
    } catch (error) {
      console.error("Error updating document validity:", error);
      toast.error("حدث خطأ أثناء تحديث حالة المستند");
    } finally {
      setIsSaving(false);
    }
  };

  const handleValidateRegistration = async () => {
    if (!selectedIntern) return;

    setIsValidating(true);
    try {
      const formData = new FormData();
      formData.append("internId", selectedIntern?.id!.toString());

      const result = await validateRegistration(formData);

      if (result.success) {
        // Update the intern's registration status in the UI
        setInterns(
          interns.map((intern) =>
            intern.id === selectedIntern.id
              ? { ...intern, registration_status: 2 } // 2 = Validated
              : intern
          )
        );

        setSelectedIntern({
          ...selectedIntern,
          registration_status: 2,
        });

        toast.success("تم التحقق من تسجيل المتدرب بنجاح");
      } else {
        toast.error(result.error || "حدث خطأ أثناء التحقق من التسجيل");
      }
    } catch (error) {
      console.error("Error validating registration:", error);
      toast.error("حدث خطأ أثناء التحقق من التسجيل");
    } finally {
      setIsValidating(false);
    }
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    documentName: string
  ) => {
    const file = e.target.files?.[0];
    if (!file || !selectedIntern) return;

    setUploadingDocName(documentName);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("internId", selectedIntern?.id!.toString());
      formData.append("documentName", documentName);

      const result = await uploadDocument(formData);

      if (result.success && result.document) {
        // Check if document already exists
        const existingDocIndex = documents.findIndex(
          (doc) => doc.name === documentName
        );

        if (existingDocIndex >= 0) {
          // Update existing document
          const updatedDocuments = [...documents];
          updatedDocuments[existingDocIndex] = result.document;
          setDocuments(updatedDocuments);
          // Update intern's document list
          setInterns(
            interns.map((intern) =>
              intern.id === selectedIntern.id
                ? { ...intern, documents: updatedDocuments }
                : intern
            )
          );
        } else {
          // Add new document
          setDocuments([...documents, result.document]);
          // Update intern's document list
          setInterns(
            interns.map((intern) =>
              intern.id === selectedIntern.id
                ? {
                    ...intern,
                    documents: [...(intern.documents || []), result.document],
                  }
                : intern
            )
          );
        }

        toast.success("تم رفع المستند بنجاح");
      } else {
        toast.error(result.error || "حدث خطأ أثناء رفع المستند");
      }
    } catch (error) {
      console.error("Error uploading document:", error);
      toast.error("حدث خطأ أثناء رفع المستند");
    } finally {
      setUploadingDocName(null);
    }
  };

  const getRegistrationStatusText = (status: number) => {
    switch (status) {
      case 0:
        return "غير مكتمل";
      case 1:
        return "قيد المراجعة";
      case 2:
        return "مؤكد";
      case 3:
        return "مرفوض";
      default:
        return "غير معروف";
    }
  };

  const getRegistrationStatusIcon = (status: number) => {
    switch (status) {
      case 0:
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 1:
        return <AlertCircle className="h-5 w-5 text-blue-500" />;
      case 2:
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 3:
        return <X className="h-5 w-5 text-red-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const areAllDocumentsValid = () => {
    if (!selectedIntern || !documents.length) return false;

    // Check if all required documents exist and are valid
    return requiredDocuments.every((reqDoc) => {
      const doc = documents.find((d) => d.name === reqDoc);
      return doc && doc.valid;
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("ar-DZ");
  };

  const columns: ColumnDef<Training>[] = [
    {
      accessorKey: "type",
      header: () => <div className="text-right">نوع الدورة</div>,
      cell: ({ row }) => <div className="text-right">{row.original.type}</div>,
    },
    {
      accessorKey: "registration_start_date",
      header: () => <div className="text-right">تاريخ بداية التسجيل</div>,
      cell: ({ row }) => (
        <div className="text-right">
          {row.original.registration_start_date
            ? formatDate(row.original.registration_start_date as Date)
            : "-"}
        </div>
      ),
    },
    {
      accessorKey: "registration_end_date",
      header: () => <div className="text-right">تاريخ نهاية التسجيل</div>,
      cell: ({ row }) => (
        <div className="text-right">
          {row.original.registration_end_date
            ? formatDate(row.original.registration_end_date as Date)
            : "-"}
        </div>
      ),
    },
    {
      accessorKey: "interns",
      header: () => <div className="text-right">عدد المتدربين</div>,
      cell: ({ row }) => (
        <div className="text-right">{row.original.interns?.length || 0}</div>
      ),
    },
    {
      id: "actions",
      header: () => <div className="text-right">الإجراءات</div>,
      cell: ({ row }) => (
        <div className="text-right">
          <Button
            variant={
              selectedTraining?.id === row.original.id ? "default" : "outline"
            }
            onClick={() => setSelectedTraining(row.original)}
          >
            عرض المتدربين
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6" dir="rtl">
      <Tabs defaultValue="trainings" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="trainings">الدورات التدريبية</TabsTrigger>
          <TabsTrigger value="interns" disabled={!selectedTraining}>
            المتدربين
          </TabsTrigger>
        </TabsList>

        <TabsContent value="trainings">
          <Card dir="rtl">
            <CardHeader>
              <CardTitle>الدورات التدريبية في فترة التسجيل</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center items-center py-12">
                  <p className="text-muted-foreground">
                    جاري تحميل البيانات...
                  </p>
                </div>
              ) : trainings.length > 0 ? (
                <DataTable columns={columns} data={trainings} dir="rtl" />
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">
                    لا توجد دورات تدريبية في فترة التسجيل حالياً
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="interns">
          {selectedTraining && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6" dir="rtl">
              <Card className="md:col-span-1">
                <CardHeader>
                  <CardTitle>قائمة المتدربين</CardTitle>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="flex justify-center items-center py-12">
                      <p className="text-muted-foreground">
                        جاري تحميل البيانات...
                      </p>
                    </div>
                  ) : interns.length > 0 ? (
                    <div className="space-y-2">
                      {interns.map((intern) => (
                        <Button
                          key={intern.id}
                          variant={
                            selectedIntern?.id === intern.id
                              ? "default"
                              : "outline"
                          }
                          className="w-full justify-start text-right"
                          onClick={() => handleSelectIntern(intern)}
                        >
                          <div className="flex items-center justify-between w-full">
                            <span>
                              {intern.firstname} {intern.lastname}
                            </span>
                            <span>
                              {getRegistrationStatusIcon(
                                intern.registration_status!
                              )}
                            </span>
                          </div>
                        </Button>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">
                        لا يوجد متدربين مسجلين في هذه الدورة
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {selectedIntern && (
                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle>
                      <div className="flex justify-between items-center">
                        <span>
                          تفاصيل المتدرب: {selectedIntern.firstname}{" "}
                          {selectedIntern.lastname}
                        </span>
                        <div className="flex items-center gap-2">
                          <span>
                            {getRegistrationStatusText(
                              selectedIntern.registration_status!
                            )}
                          </span>
                          {getRegistrationStatusIcon(
                            selectedIntern.registration_status!
                          )}
                        </div>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h3 className="font-semibold mb-2">
                          المعلومات الشخصية
                        </h3>
                        <div className="space-y-1">
                          <p>
                            <span className="text-muted-foreground">
                              الاسم الكامل:
                            </span>{" "}
                            {selectedIntern.firstname}{" "}
                            {selectedIntern.middlename || ""}{" "}
                            {selectedIntern.lastname}
                          </p>
                          {selectedIntern.birthdate && (
                            <p>
                              <span className="text-muted-foreground">
                                تاريخ الميلاد:
                              </span>{" "}
                              {formatDate(selectedIntern.birthdate as Date)}
                            </p>
                          )}
                          {selectedIntern.email && (
                            <p>
                              <span className="text-muted-foreground">
                                البريد الإلكتروني:
                              </span>{" "}
                              {selectedIntern.email}
                            </p>
                          )}
                          {selectedIntern.personal_phone_number && (
                            <p>
                              <span className="text-muted-foreground">
                                رقم الهاتف:
                              </span>{" "}
                              {selectedIntern.personal_phone_number}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-4">المستندات المطلوبة</h3>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="text-right">
                              اسم المستند
                            </TableHead>
                            <TableHead className="text-right">الحالة</TableHead>
                            <TableHead className="text-right">صالح</TableHead>
                            <TableHead className="text-right">
                              الإجراءات
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {requiredDocuments.map((docName) => {
                            const doc = documents.find(
                              (d) => d.name === docName
                            );
                            return (
                              <TableRow key={docName}>
                                <TableCell>{docName}</TableCell>
                                <TableCell>
                                  {doc ? (
                                    <span className="flex items-center text-green-600">
                                      <Check className="mr-1 h-4 w-4" /> موجود
                                    </span>
                                  ) : (
                                    <span className="flex items-center text-red-600">
                                      <X className="mr-1 h-4 w-4" /> غير موجود
                                    </span>
                                  )}
                                </TableCell>
                                <TableCell>
                                  {doc && (
                                    <Checkbox
                                      checked={doc.valid}
                                      onCheckedChange={() =>
                                        handleToggleValidity(doc)
                                      }
                                      disabled={isSaving}
                                    />
                                  )}
                                </TableCell>
                                <TableCell>
                                  <div className="flex gap-2">
                                    {doc && (
                                      <Link href={doc.path} target="_blank">
                                        <Button variant="outline" size="sm">
                                          <Eye className="h-4 w-4" />
                                        </Button>
                                      </Link>
                                    )}
                                    <div className="relative">
                                      <Input
                                        type="file"
                                        id={`upload-${docName}`}
                                        className="hidden"
                                        onChange={(e) =>
                                          handleFileUpload(e, docName)
                                        }
                                      />
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() =>
                                          document
                                            .getElementById(`upload-${docName}`)
                                            ?.click()
                                        }
                                        disabled={uploadingDocName === docName}
                                      >
                                        {uploadingDocName === docName ? (
                                          "جاري الرفع..."
                                        ) : (
                                          <Upload className="h-4 w-4" />
                                        )}
                                      </Button>
                                    </div>
                                  </div>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </div>

                    <div className="flex justify-end">
                      <Button
                        onClick={handleValidateRegistration}
                        disabled={
                          !areAllDocumentsValid() ||
                          isValidating ||
                          selectedIntern.registration_status === 2
                        }
                      >
                        {isValidating ? "جاري التحقق..." : "تأكيد التسجيل"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

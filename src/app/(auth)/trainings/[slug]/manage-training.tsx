"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { X, Upload, Plus, Save } from "lucide-react";
import * as XLSX from "xlsx";
import { addStudents, updateDocuments, getTraining } from "@/actions/trainings";
import toast from "react-hot-toast";
import { InternsTable } from "./interns-table";

export function ManageTraining({ trainingId }: { trainingId: number }) {
  const [interns, setInterns] = useState<Partial<Intern>[]>([]);
  const [documents, setDocuments] = useState<string[]>([]);
  const [newDocument, setNewDocument] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [training, setTraining] = useState<Training | null>(null);
  const [isSubmittingStudents, setIsSubmittingStudents] = useState(false);
  const [isSubmittingDocuments, setIsSubmittingDocuments] = useState(false);

  useEffect(() => {
    // Fetch training data when component mounts
    const fetchTraining = async () => {
      if (trainingId) {
        const data = await getTraining(trainingId);
        if (data) {
          setTraining(data);
          setDocuments(data.documents || []);
          setInterns(data.interns || []);
        }
      }
    };

    fetchTraining();
  }, [trainingId]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = new Uint8Array(event.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });

        // Assume the first sheet contains our data
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];

        // Convert to JSON
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        // Map the data to our Student type
        // Assuming the Excel has columns named "الاسم" and "اللقب"
        const parsedStudents = jsonData.map((row: any) => ({
          firstname: row["الاسم"] || "",
          lastname: row["اللقب"] || "",
          training_id: trainingId,
        }));

        setInterns(parsedStudents);
      } catch (error) {
        console.error("Error parsing Excel file:", error);
        toast.error("حدث خطأ أثناء قراءة ملف Excel");
      }
    };

    reader.readAsArrayBuffer(file);
  };

  const addDocument = () => {
    if (newDocument.trim() && !documents.includes(newDocument.trim())) {
      setDocuments([...documents, newDocument.trim()]);
      setNewDocument("");
    }
  };

  const removeDocument = (index: number) => {
    const newDocuments = [...documents];
    newDocuments.splice(index, 1);
    setDocuments(newDocuments);
  };

  const handleSaveStudents = async () => {
    if (!trainingId || interns.length === 0) return;

    setIsSubmittingStudents(true);

    try {
      // Create a FormData object
      const formData = new FormData();
      formData.append("training_id", trainingId.toString());
      formData.append("students", JSON.stringify(interns));

      // Call the server action
      const result = await addStudents(formData);

      if (result?.error) {
        toast.error(result.error);
      } else if (result?.success) {
        toast.success("تم حفظ بيانات المتربصين بنجاح");

        setFileName(null);
      }
    } catch (error) {
      console.error("Error saving students:", error);
      toast.error("حدث خطأ أثناء حفظ بيانات المتربصين");
    } finally {
      setIsSubmittingStudents(false);
    }
  };

  const handleSaveDocuments = async () => {
    if (!trainingId) return;

    setIsSubmittingDocuments(true);

    try {
      // Create a FormData object
      const formData = new FormData();
      formData.append("trainingId", trainingId.toString());
      formData.append("documents", JSON.stringify(documents));

      // Call the server action
      const result = await updateDocuments(formData);

      if (result?.error) {
        toast.error("خطأ", {
          // description: result.error,
          // variant: "destructive",
        });
      } else if (result?.success) {
        toast.success("تم حفظ المستندات المطلوبة بنجاح");
      }
    } catch (error) {
      console.error("Error saving documents:", error);
      toast.error("حدث خطأ أثناء حفظ المستندات");
    } finally {
      setIsSubmittingDocuments(false);
    }
  };

  if (!trainingId) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <p className="text-muted-foreground">لم يتم تحديد دورة تدريبية</p>
            <Button asChild className="mt-4">
              <a href="/">العودة إلى الصفحة الرئيسية</a>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {training && (
        <Card>
          <CardHeader>
            <CardTitle>معلومات الدورة: {training.type}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">تاريخ البداية</p>
                <p>
                  {new Date(training.start_date).toLocaleDateString("ar-DZ")}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">تاريخ النهاية</p>
                <p>{new Date(training.end_date).toLocaleDateString("ar-DZ")}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>المستندات المطلوبة</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="أضف مستند مطلوب"
              value={newDocument}
              onChange={(e) => setNewDocument(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && (e.preventDefault(), addDocument())
              }
            />
            <Button type="button" onClick={addDocument} size="icon">
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            {documents.map((doc, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-sm py-1 px-3"
              >
                {doc}
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 mr-1 hover:bg-transparent"
                  onClick={() => removeDocument(index)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            ))}
            {documents.length === 0 && (
              <p className="text-sm text-muted-foreground">
                لم تتم إضافة أي مستندات بعد
              </p>
            )}
          </div>

          <div className="flex justify-end">
            <Button
              onClick={handleSaveDocuments}
              disabled={isSubmittingDocuments}
            >
              <Save className="ml-2 h-4 w-4" />
              {isSubmittingDocuments ? "جاري الحفظ..." : "حفظ المستندات"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>قائمة المتربصين</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="excel-upload">
              ملف Excel يحتوي على قائمة المتربصين
            </Label>
            <div className="flex items-center gap-2">
              <Input
                id="excel-upload"
                type="file"
                accept=".xlsx,.xls"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => document.getElementById("excel-upload")?.click()}
                className="w-full"
              >
                <Upload className="ml-2 h-4 w-4" />
                {fileName ? fileName : "اختر ملف Excel"}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              يجب أن يحتوي الملف على عمودين: "الاسم" و "اللقب"
            </p>
          </div>

          <InternsTable interns={interns} />

          <div className="flex justify-end">
            <Button
              onClick={handleSaveStudents}
              disabled={
                !fileName || interns.length === 0 || isSubmittingStudents
              }
            >
              <Save className="ml-2 h-4 w-4" />
              {isSubmittingStudents ? "جاري الحفظ..." : "حفظ قائمة المتربصين"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

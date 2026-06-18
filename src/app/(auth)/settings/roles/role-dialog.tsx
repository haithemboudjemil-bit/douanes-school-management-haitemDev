"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { AlertCircle, Check, CheckCircle2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PERMISSIONS } from "@/lib/constants";
import { Checkbox } from "@/components/ui/checkbox";
import { createRole, updateRole } from "@/actions/roles";
import { hasPermission } from "@/lib/auth-utils";

interface RoleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  role: Role | null;
  onSave: (role: Role, oldRoleName?: string) => void;
  session: UserSession;
}

export function RoleDialog({
  open,
  onOpenChange,
  role,
  onSave,
  session,
}: RoleDialogProps) {
  const [formData, setFormData] = useState<{
    id?: number;
    name: string;
    permissions: number[];
  }>({
    name: "",
    permissions: [],
  });

  const [errors, setErrors] = useState<{ name?: string; permissions?: string }>(
    {}
  );
  const [serverError, setServerError] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (role) {
      setFormData({
        name: role.name,
        permissions: role.permissions?.map((p) => p.id) || [],
      });
    } else {
      setFormData({
        name: "",
        permissions: [],
      });
    }
  }, [role, open]);

  const validateName = (value: string) => {
    if (!value) {
      setErrors((prev) => ({ ...prev, name: "اسم الدور مطلوب" }));
      return false;
    }
    setErrors((prev) => ({ ...prev, name: undefined }));
    return true;
  };

  const validatePermissions = (value: number[]) => {
    if (!value.length) {
      setErrors((prev) => ({
        ...prev,
        permissions: "يجب اختيار صلاحية واحدة على الأقل",
      }));
      return false;
    }
    setErrors((prev) => ({ ...prev, permissions: undefined }));
    return true;
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, name: value }));
    validateName(value);
    setIsSuccess(false);
  };

  const handlePermissionChange = (permission: number, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      permissions: checked
        ? [...(prev.permissions || []), permission]
        : prev.permissions?.filter((p) => p !== permission),
    }));
    validatePermissions(formData.permissions);
    setIsSuccess(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    // Validate all fields
    const isNameValid = validateName(formData.name);
    const arePermissionsValid = validatePermissions(formData.permissions);

    if (!isNameValid || !arePermissionsValid) return;

    try {
      setIsSubmitting(true);

      // Create FormData object
      const formDataObj = new FormData();
      formDataObj.append("name", formData.name);
      formData.permissions?.forEach((permission) => {
        formDataObj.append("permissions", permission.toString());
      });

      let result;
      if (role) {
        result = await updateRole(role.name, formDataObj);
      } else {
        result = await createRole(formDataObj);
      }

      if (!result.success) {
        setServerError(result.error || "فشل إنشاء الدور");
        return;
      }

      setIsSuccess(true);

      if (role) {
        onSave(result.role!, role.name);
        return;
      }

      onSave(result.role!);
      setFormData({
        name: "",
        permissions: [],
      });
    } catch (error) {
      console.error("Create role error:", error);
      setServerError("حدث خطأ أثناء إنشاء الدور");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[525px]" dir="rtl">
        <form onSubmit={handleSubmit}>
          <DialogHeader className="mt-2">
            <DialogTitle className="text-right">
              {role ? "تعديل الدور" : "إنشاء دور"}
            </DialogTitle>
            <DialogDescription className="text-right">
              {role
                ? "تحديث تفاصيل وصلاحيات الدور."
                : "إضافة دور جديد بصلاحيات محددة."}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            {serverError && (
              <div className="flex items-center gap-2 rounded-md bg-destructive/15 p-3 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                <p>{serverError}</p>
              </div>
            )}

            {isSuccess && (
              <div className="flex items-center gap-2 rounded-md bg-green-100 p-3 text-sm text-green-800">
                <CheckCircle2 className="h-4 w-4" />
                <p>تم إنشاء الدور بنجاح! جاري التحويل...</p>
              </div>
            )}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-left">
                الاسم
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={handleNameChange}
                placeholder="أدخل اسم الدور"
                className="col-span-3"
                disabled={isSubmitting}
                required
              />
              {errors.name && (
                <p className="text-sm text-destructive col-span-3 col-start-2">
                  {errors.name}
                </p>
              )}
            </div>
            <div className="grid grid-cols-1 gap-4 pt-4">
              <Label className="mb-2">الصلاحيات</Label>
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                {Object.values(PERMISSIONS).map((permission) => (
                  <div
                    key={permission}
                    className="flex items-center gap-2 space-x-reverse"
                  >
                    <Checkbox
                      id={"perm-" + permission}
                      checked={formData.permissions?.includes(permission)}
                      onCheckedChange={(checked) =>
                        handlePermissionChange(permission, checked as boolean)
                      }
                      disabled={isSubmitting}
                    />
                    <Label
                      htmlFor={"perm-" + permission}
                      className="text-sm font-normal cursor-pointer"
                    >
                      {permission}
                    </Label>
                  </div>
                ))}
              </div>
              {errors.permissions && (
                <p className="text-sm text-destructive">{errors.permissions}</p>
              )}
            </div>
          </div>
          <DialogFooter className="flex-row-reverse sm:justify-start">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              <X className="ml-2 h-4 w-4" />
              إلغاء
            </Button>
            {role ? (
              <Button
                type="submit"
                className="mr-2"
                disabled={
                  isSubmitting ||
                  !hasPermission(session, PERMISSIONS.UPDATE_ROLE)
                }
              >
                <Check className="ml-2 h-4 w-4" />
                {"تحديث"}
              </Button>
            ) : (
              <Button
                type="submit"
                className="mr-2"
                disabled={
                  isSubmitting ||
                  !hasPermission(session, PERMISSIONS.CREATE_ROLE)
                }
              >
                <Check className="ml-2 h-4 w-4" />
                {"إنشاء"}
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

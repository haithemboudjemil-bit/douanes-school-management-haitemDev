"use client";

import type React from "react";

import { useEffect, useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createUser, updateUser } from "@/actions/users";
import { z } from "zod";
import { ACCOUNT_STATUS, PERMISSIONS } from "@/lib/constants";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { hasPermission } from "@/lib/auth-utils";

type UserWithoutPassword = Omit<User, "password">;

interface UserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: UserWithoutPassword | null;
  roles: Role[];
  onSave: (user: User) => void;
  session: UserSession;
}

// Validation schema
const createUserSchema = z.object({
  username: z.string().min(3, "يجب ان يكون اسم المستخدم 3 حروف على الاقل"),
  password: z
    .string()
    .min(8, "يجب ان تكون كلمة المرور 8 حروف على الاقل")
    .max(32, "يجب ان تكون كلمة المرور 32 حرف على الاكثر")
    .or(z.undefined()),
  firstname: z.string().min(1, "الاسم مطلوب"),
  lastname: z.string().min(1, "اللقب مطلوب"),
  status: z.union(
    [z.literal(ACCOUNT_STATUS.ACTIVE), z.literal(ACCOUNT_STATUS.SUSPENDED)],
    { required_error: "حالة المستخدم مطلوبة" }
  ),
  role_id: z.number().min(1, "الدور مطلوب"),
});

type FormData = z.infer<typeof createUserSchema>;

export default function UserDialog({
  open,
  onOpenChange,
  user,
  roles,
  onSave,
  session,
}: UserDialogProps) {
  const [formData, setFormData] = useState<FormData>({
    username: "",
    password: undefined,
    firstname: "",
    lastname: "",
    status: ACCOUNT_STATUS.ACTIVE,
    role_id: 0,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>(
    {}
  );
  const [serverError, setServerError] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = <T,>(field: keyof FormData, value: T) => {
    try {
      createUserSchema.shape[field].parse(value);
      setErrors((prev) => ({ ...prev, [field]: undefined }));
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        setErrors((prev) => ({
          ...prev,
          [field]: error.errors[0].message,
        }));
        return false;
      }
      return true;
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name as keyof FormData, value);
    setIsSuccess(false);
  };

  const handleToggleChange = (value: string) => {
    setFormData((prev) => ({ ...prev, status: value }));
    validateField("status", value);
    setIsSuccess(false);
  };

  const handleSelectChange = (value: string) => {
    const parsedValue = parseInt(value);
    setFormData((prev) => ({ ...prev, role_id: parsedValue }));
    validateField("role_id", parsedValue);
    setIsSuccess(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    // Validate all fields
    let isValid = true;
    Object.entries(formData).forEach(([field, value]) => {
      const fieldValid = validateField(field as keyof FormData, value);
      if (!fieldValid) isValid = false;
    });

    if (!isValid) return;

    try {
      setIsSubmitting(true);

      // Create FormData object
      const formDataObj = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        formDataObj.append(key, value.toString());
      });

      let result;

      if (user) {
        result = await updateUser(user.id, formDataObj);
      } else {
        result = await createUser(formDataObj);
      }

      if (!result.success) {
        setServerError(result.error || "فشل إنشاء المستخدم");
        return;
      }

      setIsSuccess(true);

      onSave(result.user as User);

      if (user) return;

      setFormData({
        username: "",
        password: "",
        firstname: "",
        lastname: "",
        status: ACCOUNT_STATUS.ACTIVE,
        role_id: 0,
      });
    } catch (error) {
      console.error("Create user error:", error);
      setServerError("حدث خطأ أثناء إنشاء المستخدم");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (user) {
      setFormData({ ...user, password: "" });
    } else {
      setFormData({
        firstname: "",
        lastname: "",
        username: "",
        password: "",
        status: ACCOUNT_STATUS.ACTIVE,
        role_id: 0,
      });
    }
  }, [user, open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[525px] pt-8" dir="rtl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-right">
              {user ? "تعديل المستخدم" : "إنشاء مستخدم"}
            </DialogTitle>
            <DialogDescription className="text-right">
              {user
                ? "تحديث تفاصيل ودور المستخدم."
                : "إضافة مستخدم جديد إلى النظام."}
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
                <p>
                  {user
                    ? "تم تحديث المستخدم بنجاح!"
                    : "تم إنشاء المستخدم بنجاح!"}
                </p>
              </div>
            )}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="firstname" className="text-left">
                الاسم
              </Label>
              <Input
                id="firstname"
                name="firstname"
                value={formData.firstname}
                onChange={handleChange}
                disabled={isSubmitting}
                placeholder="أدخل الاسم"
                className="col-span-3"
              />
              {errors.firstname && (
                <p className="text-sm text-destructive col-span-3 col-start-2">
                  {errors.firstname}
                </p>
              )}
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="lastname" className="text-left">
                اللقب
              </Label>
              <Input
                id="lastname"
                name="lastname"
                value={formData.lastname}
                onChange={handleChange}
                disabled={isSubmitting}
                placeholder="أدخل اللقب"
                className="col-span-3"
              />
              {errors.lastname && (
                <p className="text-sm text-destructive col-span-3 col-start-2">
                  {errors.lastname}
                </p>
              )}
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="username" className="text-left">
                اسم المستخدم
              </Label>
              <Input
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                disabled={isSubmitting}
                placeholder="أدخل اسم المستخدم"
                className="col-span-3"
              />
              {errors.username && (
                <p className="text-sm text-destructive col-span-3 col-start-2">
                  {errors.username}
                </p>
              )}
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="password" className="text-left">
                كلمة المرور
              </Label>
              <Input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                disabled={isSubmitting}
                placeholder="أدخل كلمة المرور (أو أتركها فارغة في حال لا يتم تغييرها)"
                className="col-span-3"
              />
              {errors.password && (
                <p className="text-sm text-destructive col-span-3 col-start-2">
                  {errors.password}
                </p>
              )}
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="role" className="text-left">
                الدور
              </Label>
              <Select
                defaultValue={user ? formData.role_id.toString() : undefined}
                onValueChange={handleSelectChange}
                disabled={isSubmitting}
              >
                <SelectTrigger id="role_id">
                  <SelectValue placeholder="اختر الدور" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => (
                    <SelectItem
                      key={"role" + role.id}
                      value={role.id.toString()}
                    >
                      {role.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.role_id && (
                <p className="text-sm text-destructive col-span-3 col-start-2">
                  {errors.role_id}
                </p>
              )}
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-left">
                الحالة
              </Label>
              <ToggleGroup
                type="single"
                variant="outline"
                value={formData.status}
                onValueChange={handleToggleChange}
                disabled={isSubmitting}
                className="space-x-2"
              >
                {Object.values(ACCOUNT_STATUS).map((status) => (
                  <ToggleGroupItem key={status} value={status}>
                    {status}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              {errors.status && (
                <p className="text-sm text-destructive col-span-3 col-start-2">
                  {errors.status}
                </p>
              )}
            </div>
          </div>
          <DialogFooter className="flex-row-reverse sm:justify-start">
            <Button
              type="button"
              className="cursor-pointer"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              <X className="ml-2 h-4 w-4" />
              إلغاء
            </Button>
            {user ? (
              <Button
                type="submit"
                className="mr-2 cursor-pointer"
                disabled={
                  isSubmitting ||
                  !hasPermission(session, PERMISSIONS.UPDATE_USER)
                }
              >
                <Check className="ml-2 h-4 w-4" />
                {"تحديث"}
              </Button>
            ) : (
              <Button
                type="submit"
                className="mr-2 cursor-pointer"
                disabled={
                  isSubmitting ||
                  !hasPermission(session, PERMISSIONS.CREATE_USER)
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

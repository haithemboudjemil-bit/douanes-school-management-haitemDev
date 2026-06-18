"use client";

import type React from "react";

import { useState, useTransition } from "react";
<<<<<<< HEAD
import { redirect, useRouter } from "next/navigation";
=======
import { useRouter } from "next/navigation";
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
import { z } from "zod";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { login } from "@/actions/auth";

// Validation schema
const loginSchema = z.object({
  password: z
    .string()
    .min(8, "يجب ان تكون كلمة المرور 8 حروف على الاقل")
    .max(32, "يجب ان تكون كلمة المرور 32 حرف على الاكثر"),
  username: z.string().min(3, "يجب ان يكون اسم المستخدم 3 حروف على الاقل"),
});

<<<<<<< HEAD





type LoginFormData = z.infer<typeof loginSchema>;

export function LoginForm() {

  //varibales
=======
type LoginFormData = z.infer<typeof loginSchema>;

export function LoginForm() {
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState<LoginFormData>({
    username: "",
    password: "",
  });
<<<<<<< HEAD






=======
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
  const [errors, setErrors] = useState<
    Partial<Record<keyof LoginFormData, string>>
  >({});
  const [serverError, setServerError] = useState<string>("");

<<<<<<< HEAD




=======
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
  const validateField = (field: keyof LoginFormData, value: string) => {
    try {
      loginSchema.shape[field].parse(value);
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

<<<<<<< HEAD



=======
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name as keyof LoginFormData, value);
  };

<<<<<<< HEAD






  const handleSubmit = async (e: React.FormEvent) => {

          e.preventDefault();
          setServerError("");



          // Validate all fields
          let isValid = true;
          Object.entries(formData).forEach(([field, value]) => {
            const fieldValid = validateField(field as keyof LoginFormData, value);
            if (!fieldValid) isValid = false;
          });

          if (!isValid) return;


          // Create FormData object
          const formDataObj = new FormData();
          formDataObj.append("username", formData.username);
          formDataObj.append("password", formData.password);


          startTransition(async () => {
                    try {

                      const result = await login(formDataObj); //success: true,redirectTo: /dashborad,


                      if (!result.success) {
                        setServerError(result.error || "فشل تسجيل الدخول");
                        return;
                      }

                      setIsSuccess(true);

                      if (result.redirectTo) {
                        console.log(result.redirectTo)
                        router.push(result.redirectTo);
                      }


                     


                        



                   


                    } catch (error) {
                      console.error("Login error:", error);
                      setServerError("حدث خطأ أثناء محاولة تسجيل الدخول");
                    }
          });


  };









=======
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    // Validate all fields
    let isValid = true;
    Object.entries(formData).forEach(([field, value]) => {
      const fieldValid = validateField(field as keyof LoginFormData, value);
      if (!fieldValid) isValid = false;
    });

    if (!isValid) return;

    // Create FormData object
    const formDataObj = new FormData();
    formDataObj.append("username", formData.username);
    formDataObj.append("password", formData.password);

    startTransition(async () => {
      try {
        const result = await login(formDataObj);

        if (!result.success) {
          setServerError(result.error || "فشل تسجيل الدخول");
          return;
        }

        setIsSuccess(true);

        // Redirect to system setup page on success
        router.push("/system-setup");
        router.refresh();
      } catch (error) {
        console.error("Login error:", error);
        setServerError("حدث خطأ أثناء محاولة تسجيل الدخول");
      }
    });
  };

>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
  return (
    <Card>
      <CardHeader>
        <CardTitle>تسجيل الدخول</CardTitle>
      </CardHeader>
<<<<<<< HEAD

=======
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4 mb-6">
          {serverError && (
            <div className="flex items-center gap-2 rounded-md bg-destructive/15 p-3 text-sm text-destructive">
              <AlertCircle className="h-4 w-4" />
              <p>{serverError}</p>
            </div>
          )}

          {isSuccess && (
            <div className="flex items-center gap-2 rounded-md bg-green-100 p-3 text-sm text-green-800">
              <CheckCircle2 className="h-4 w-4" />
<<<<<<< HEAD
              <p>تم تسجيل الدخول بنجاح.</p>
=======
              <p>
                تم إنشاء حساب المسؤول بنجاح! جاري التحويل إلى صفحة تسجيل
                الدخول...
              </p>
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="username">اسم المستخدم</Label>
            <Input
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              disabled={isPending}
              placeholder="أدخل اسم المستخدم"
            />
            {errors.username && (
              <p className="text-sm text-destructive mt-1">{errors.username}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">كلمة المرور</Label>
            <Input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              disabled={isPending}
              placeholder="أدخل كلمة المرور"
            />
            {errors.password && (
              <p className="text-sm text-destructive mt-1">{errors.password}</p>
            )}
          </div>
        </CardContent>

        <CardFooter>
          <Button
            type="submit"
            className="w-full cursor-pointer"
            disabled={isPending}
          >
            {isPending ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

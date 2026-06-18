"use client";

import type React from "react";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createAdmin } from "@/lib/admin";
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
import { AlertCircle, CheckCircle2 } from "lucide-react";

export function AdminSetupForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!username || !password) {
      setError("اسم المستخدم وكلمة المرور مطلوبان");
      return;
    }

    if (password !== confirmPassword) {
      setError("كلمات المرور غير متطابقة");
      return;
    }

    if (password.length < 8) {
      setError("يجب أن تكون كلمة المرور 8 أحرف على الأقل");
      return;
    }

    try {
      setIsLoading(true);
      const result = await createAdmin({ username, password });

      if (result.success) {
        setIsSuccess(true);
        // Redirect to login page after 2 seconds
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      } else {
        setError(result.error || "فشل في إنشاء حساب المسؤول");
      }
    } catch (err) {
      setError("حدث خطأ غير متوقع");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>إعداد حساب المسؤول</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="mt-2 mb-6 space-y-4">
          {error && (
            <div className="flex items-center gap-2 rounded-md bg-destructive/15 p-3 text-sm text-destructive">
              <AlertCircle className="h-4 w-4" />
              <p>{error}</p>
            </div>
          )}

          {isSuccess && (
            <div className="flex items-center gap-2 rounded-md bg-green-100 p-3 text-sm text-green-800">
              <CheckCircle2 className="h-4 w-4" />
              <p>
                تم إنشاء حساب المسؤول بنجاح! جاري التحويل إلى صفحة تسجيل
                الدخول...
              </p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="username">اسم المستخدم</Label>
            <Input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={isLoading || isSuccess}
              placeholder="أدخل اسم المستخدم"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">كلمة المرور</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading || isSuccess}
              placeholder="أدخل كلمة المرور"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">تأكيد كلمة المرور</Label>
            <Input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={isLoading || isSuccess}
              placeholder="أدخل كلمة المرور مرة أخرى"
              required
            />
          </div>
        </CardContent>

        <CardFooter>
          <Button
            type="submit"
            className="w-full cursor-pointer"
            disabled={isLoading || isSuccess}
          >
            {isLoading ? "جاري إنشاء الحساب..." : "إنشاء حساب المسؤول"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

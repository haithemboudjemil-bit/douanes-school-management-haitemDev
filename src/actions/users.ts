"use server";

import { z } from "zod";
import prisma from "@/services/prisma";
import { hash } from "crypto";
import { ACCOUNT_STATUS } from "@/lib/constants";

// Validation schema for creating a user
const createUserSchema = z.object({
  username: z.string().min(3, "يجب ان يكون اسم المستخدم 3 حروف على الاقل"),
  password: z
    .string()
    .min(8, "يجب ان تكون كلمة المرور 8 حروف على الاقل")
    .max(32, "يجب ان تكون كلمة المرور 32 حرف على الاكثر"),
  firstname: z.string().min(1, "الاسم مطلوب"),
  lastname: z.string().min(1, "اللقب مطلوب"),
  role_id: z.number().min(1, "الدور مطلوب"),
  status: z.union(
    [z.literal(ACCOUNT_STATUS.ACTIVE), z.literal(ACCOUNT_STATUS.SUSPENDED)],
    { required_error: "حالة المستخدم مطلوبة" }
  ),
});

// Validation schema for updating a user
const updateUserSchema = z.object({
  firstname: z.string().min(1, "الاسم مطلوب").optional(),
  lastname: z.string().min(1, "اللقب مطلوب").optional(),
  roleId: z.number().min(1, "الدور مطلوب").optional(),
  password: z
    .string()
    .min(8, "يجب ان تكون كلمة المرور 8 حروف على الاقل")
    .max(32, "يجب ان تكون كلمة المرور 32 حرف على الاكثر")
    .or(z.undefined()),
  status: z.union(
    [z.literal(ACCOUNT_STATUS.ACTIVE), z.literal(ACCOUNT_STATUS.SUSPENDED)],
    { required_error: "حالة المستخدم مطلوبة" }
  ),
});

export type CreateUserResult = {
  success: boolean;
  error?: string;
  user?: Omit<User, "password">;
};

export async function createUser(
  formData: FormData
): Promise<CreateUserResult> {
  try {
    // Extract form data
    const data = {
      username: formData.get("username") as string,
      password: formData.get("password") as string,
      firstname: formData.get("firstname") as string,
      lastname: formData.get("lastname") as string,
      status: formData.get("status") as string,
      role_id: parseInt(formData.get("role_id") as string),
    };

    // Validate input
    const result = createUserSchema.safeParse(data);
    if (!result.success) {
      return {
        success: false,
        error: result.error.errors[0]?.message || "بيانات غير صالحة",
      };
    }

    // Check if username already exists
    const existingUser = await prisma.user.findUnique({
      where: { username: data.username },
    });

    if (existingUser) {
      return {
        success: false,
        error: `يوجد حساب باسم المستخدم ${data.username}`,
      };
    }

    // Hash password
    const hashedPassword = hash("sha512", data.password);

    // Create user
    const user = await prisma.user.create({
      data: {
        ...data,
        password: hashedPassword,
      },
      omit: {
        password: true,
      },
      include: {
        role: true,
      },
    });

    return { success: true, user: user };
  } catch (error) {
    console.error("Create user error:", error);
    return {
      success: false,
      error: "حدث خطأ أثناء إنشاء المستخدم",
    };
  }
}

export async function updateUser(
  userId: number,
  formData: FormData
): Promise<CreateUserResult> {
  try {
    // Extract form data
    const data = {
      firstname: formData.get("firstname") as string,
      lastname: formData.get("lastname") as string,
      roleId: parseInt(formData.get("roleId") as string),
      status: formData.get("status") as string,
      password: (formData.get("password") as string) || undefined,
    };

    // Remove empty password
    if (!data.password) {
      delete data.password;
    }

    // Validate input
    const result = updateUserSchema.safeParse(data);
    if (!result.success) {
      return {
        success: false,
        error: result.error.errors[0]?.message || "بيانات غير صالحة",
      };
    }

    // Hash password if provided
    if (data.password) {
      data.password = hash("sha512", data.password);
    }

    // Update user
    const user = await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        ...data,
      },
      omit: {
        password: true,
      },
      include: {
        role: true,
      },
    });

    return { success: true, user: user };
  } catch (error) {
    console.error("Update user error:", error);
    return {
      success: false,
      error: "حدث خطأ أثناء تحديث المستخدم",
    };
  }
}

export async function deleteUser(userId: number): Promise<CreateUserResult> {
  try {
    await prisma.user.delete({
      where: {
        id: userId,
      },
      include: {
        refresh_token: true,
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Delete user error:", error);
    return {
      success: false,
      error: "حدث خطأ أثناء حذف المستخدم",
    };
  }
}

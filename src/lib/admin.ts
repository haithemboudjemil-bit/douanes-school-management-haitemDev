"use server";

import prisma from "@/services/prisma";
import { hash } from "crypto";
import { z } from "zod";
<<<<<<< HEAD
import { ACCOUNT_STATUS } from "./constants";
=======

// This is a placeholder for your actual database logic
// You would replace this with your actual database implementation
type Admin = {
  id: string;
  username: string;
  passwordHash: string;
};
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b

export async function checkIfAdminExists(): Promise<boolean> {
  try {
    return !!(await prisma.user.findFirst());
  } catch (error) {
    console.error("Error checking if admin exists:", error);
    return false;
  }
}

export async function createAdmin({
  username,
  password,
}: {
  username: string;
  password: string;
}): Promise<{ success: boolean; error?: string }> {
  try {
    const schema = z.object({
      password: z
        .string()
        .min(8, "يجب ان تكون كلمة المرور 8 حروف على الاقل")
        .max(32, "يجب ان تكون كلمة المرور 32 حرف على الاكثر"),
      username: z.string().min(3, "يجب ان يكون اسم المستخدم 3 حروف على الاقل"),
    });

    const parsedData = schema.safeParse({ username, password });

    if (!parsedData.success) {
      return { success: false, error: parsedData.error.message };
    }

    const validatedData = parsedData.data;

    // Check if admin already exists
    const adminExists = await prisma.user.findUnique({
      where: {
        username: validatedData.username,
      },
    });

    if (adminExists) {
      return { success: false, error: "يوجد حساب باسم المستخدم مسبقا" };
    }

<<<<<<< HEAD
    // 1. Hash the password
=======
    // In a real app:
    // 1. Hash the password (NEVER store plain text passwords)
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
    const passwordHash = hash("sha512", validatedData.password);

    // 2. Create admin in database
    await prisma.user.create({
      data: {
        username: validatedData.username,
        password: passwordHash,
        firstname: "مسؤول",
        lastname: "نظام",
<<<<<<< HEAD
        status: ACCOUNT_STATUS.ACTIVE,
        role: {
          connect: { name: "مسؤول" },
=======
        role: {
          connect: { name: "admin" },
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
        },
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Error creating admin:", error);
    return { success: false, error: "فشل في إنشاء حساب المسؤول" };
  }
}

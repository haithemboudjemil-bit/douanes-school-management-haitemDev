"use server";

import { cookies } from "next/headers";
import { z } from "zod";
<<<<<<< HEAD
import { generateToken, invalidateToken } from "@/lib/auth";
=======
import { generateToken } from "@/lib/auth";
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
import prisma from "@/services/prisma";
import { redirect } from "next/navigation";
import { hash } from "node:crypto";

// Validation schema
const loginSchema = z.object({
  password: z
    .string()
    .min(8, "يجب ان تكون كلمة المرور 8 حروف على الاقل")
    .max(32, "يجب ان تكون كلمة المرور 32 حرف على الاكثر"),
  username: z.string().min(3, "يجب ان يكون اسم المستخدم 3 حروف على الاقل"),
});

export type LoginResult = {
  success: boolean;
  error?: string;
<<<<<<< HEAD
  redirectTo?: string;  //added that 
};






export async function login(formData: FormData): Promise<LoginResult> {

                  try {
                    // Extract form data
                    const username = formData.get("username") as string;
                    const password = formData.get("password") as string;


                    // Validate input
                    const result = loginSchema.safeParse({ username, password });
                    if (!result.success) {
                      return {
                        success: false,
                        error: result.error.errors[0]?.message || "بيانات غير صالحة",
                      };
                    }

                    const user = await prisma.user.findUnique({
                      where: { username },
                      include: {
                        role: {
                          include: {
                            permissions: true,
                          },
                        },
                      },
                    });

                  

                    // Check if user exists and password is correct
                    if (!user) {
                      return {
                        success: false,
                        error: "اسم المستخدم غير صحيح",
                      };
                    }

                    const passwordMatch = hash("sha512", password) === user.password;
                    if (passwordMatch === false) {
                      return {
                        success: false,
                        error: "كلمة المرور غير صحيحة",
                      };
                    }

                    
                    // Generate JWT token
                    const token = await generateToken({
                      id: user.id,
                      username: user.username,
                      roleId: user.role_id,
                      role: user.role,
                    });

                    // Save token to DB
                    await prisma.user.update({
                      where: { id: user.id },
                      data: {
                        refresh_token: {
                          upsert: {
                            update: {
                              token,
                            },
                            create: {
                              token,
                            },
                          },
                        },
                      },
                    });

                    // Set token in cookies
                    (await cookies()).set({
                      name: "auth-token",
                      value: token,
                      httpOnly: true,
                      path: "/",
                      secure: process.env.NODE_ENV === "production",
                      maxAge: 60 * 60 * 24, // 1 day
                    });


                    if(user.role?.name==="عامل مصلحة الملابس"){


                      return {
                        success: true,
                        redirectTo:'/clothing' 

                      }

                      
                    }

                    return{
                      success:true,
                    }

                  
                        





                  } catch (error) {
                    console.error("Login error:", error);
                    return {
                      success: false,
                      error: "حدث خطأ أثناء تسجيل الدخول",
                    };
                  }
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("auth-token");

  const token = cookieStore.get("auth-token")?.value || "";
  invalidateToken(token);

=======
};

export async function login(formData: FormData): Promise<LoginResult> {
  try {
    // Extract form data
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;

    // Validate input
    const result = loginSchema.safeParse({ username, password });
    if (!result.success) {
      return {
        success: false,
        error: result.error.errors[0]?.message || "بيانات غير صالحة",
      };
    }

    // Find user by username (using mock database)
    const user = await prisma.user.findUnique({
      where: { username },
    });

    // Check if user exists and password is correct
    if (!user) {
      return {
        success: false,
        error: "اسم المستخدم غير صحيح",
      };
    }

    const passwordMatch = hash("sha512", password) === user.password;
    if (passwordMatch === false) {
      return {
        success: false,
        error: "كلمة المرور غير صحيحة",
      };
    }

    // Generate JWT token
    const token = await generateToken({
      id: user.id,
      username: user.username,
      role: user.role,
    });

    // Set token in cookies
    (await cookies()).set({
      name: "auth-token",
      value: token,
      httpOnly: true,
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24, // 1 day
    });

    return { success: true };
  } catch (error) {
    console.error("Login error:", error);
    return {
      success: false,
      error: "حدث خطأ أثناء تسجيل الدخول",
    };
  }
}

export async function logout() {
  (await cookies()).delete("auth-token");
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
  redirect("/login");
}

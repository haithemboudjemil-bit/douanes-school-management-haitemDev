"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import prisma from "@/services/prisma";

// Validation schema for creating a role
const createRoleSchema = z.object({
  name: z.string().min(1, "اسم الدور مطلوب"),
  permissions: z.array(z.number()).min(1, "يجب اختيار صلاحية واحدة على الأقل"),
});

// Validation schema for updating a role
const updateRoleSchema = z.object({
  permissions: z.array(z.number()).min(1, "يجب اختيار صلاحية واحدة على الأقل"),
});

export type RoleResult = {
  success: boolean;
  error?: string;
  role?: Role;
};

export async function createRole(formData: FormData): Promise<RoleResult> {
  try {
    // Extract form data
    const name = formData.get("name") as string;
    const permissionsData = (formData.getAll("permissions") as string[]).map(
      (permission) => parseInt(permission)
    );

    // Validate input
    const result = createRoleSchema.safeParse({
      name,
      permissions: permissionsData,
    });

    if (!result.success) {
      return {
        success: false,
        error: result.error.errors[0]?.message || "بيانات غير صالحة",
      };
    }

    // Check if role already exists
    const existingRole = await prisma.role.findUnique({
      where: { name },
    });

    if (existingRole) {
      return {
        success: false,
        error: "اسم الدور موجود بالفعل",
      };
    }

    // Create role
    const role = await prisma.role.create({
      data: {
        name,
        permissions: {
          connect: permissionsData.map((permission) => ({
            id: permission,
          })),
        },
      },
      include: {
        permissions: true,
        _count: {
          select: {
            user: true,
          },
        },
      },
    });

    return { success: true, role };
  } catch (error) {
    console.error("Create role error:", error);
    return {
      success: false,
      error: "حدث خطأ أثناء إنشاء الدور",
    };
  }
}

export async function updateRole(
  name: string,
  formData: FormData
): Promise<RoleResult> {
  try {
    // Extract form data
    const newName = formData.get("name") as string;
    const permissionsData = (formData.getAll("permissions") as string[]).map(
      (permission) => parseInt(permission)
    );

    // Validate input
    const result = updateRoleSchema.safeParse({
      permissions: permissionsData,
    });

    if (!result.success) {
      return {
        success: false,
        error: result.error.errors[0]?.message || "بيانات غير صالحة",
      };
    }

    // Update role
    const role = await prisma.role.update({
      where: {
        name,
      },
      data: {
        name: newName,
        permissions: {
          connect: permissionsData.map((permission) => ({
            id: permission,
          })),
        },
      },
      include: {
        permissions: true,
        _count: {
          select: {
            user: true,
          },
        },
      },
    });

    return { success: true, role };
  } catch (error) {
    console.error("Update role error:", error);
    return {
      success: false,
      error: "حدث خطأ أثناء تحديث الدور",
    };
  }
}

export async function deleteRole(name: string): Promise<RoleResult> {
  try {
    await prisma.role.delete({
      where: {
        name,
      },
    });

    revalidatePath("/dashboard/roles");
    return { success: true };
  } catch (error) {
    console.error("Delete role error:", error);
    return {
      success: false,
      error: "حدث خطأ أثناء حذف الدور",
    };
  }
}

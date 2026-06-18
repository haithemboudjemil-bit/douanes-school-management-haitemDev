"use server";

import { getSession } from "@/lib/auth";
import { hasPermission } from "@/lib/auth-utils";
import { PERMISSIONS } from "@/lib/constants";
import prisma from "@/services/prisma";
import { redirect } from "next/navigation";
import React from "react";
import UsersTab from "./users-tab";

async function getUsers() {
  try {
    return await prisma.user.findMany({
      omit: {
        password: true,
      },
      include: {
        role: true,
      },
    });
  } catch (error) {
    return [];
  }
}

async function getRoles() {
  try {
    return await prisma.role.findMany({
      include: {
        permissions: true,
        _count: {
          select: {
            user: true,
          },
        },
      },
    });
  } catch (error) {
    return [];
  }
}

export default async function page() {
  const users = await getUsers();
  const roles = await getRoles();

  const session = await getSession();

  if (!hasPermission(session, PERMISSIONS.VIEW_USER)) redirect("/");

  return (
    <div className="container" dir="rtl">
      <div className="mb-4">
        <h1 className="text-3xl font-bold tracking-tight">الإعدادات</h1>
        <p className="text-muted-foreground">إدارة المستخدمين.</p>
      </div>
      <UsersTab users={users} roles={roles} session={session!} />
    </div>
  );
}

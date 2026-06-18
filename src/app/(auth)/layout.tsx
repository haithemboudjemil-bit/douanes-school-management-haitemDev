import type React from "react";
import { redirect } from "next/navigation";
import { getSession, verifyToken } from "@/lib/auth";
import prisma from "@/services/prisma";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/ui/app-sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Check if user is logged in
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SidebarProvider>
        <AppSidebar />
        <main className="p-4 w-full">{children}</main>
      </SidebarProvider>
    </div>
  );
}

"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import Link from "next/link";
import LogoutButton from "../logout-button";
import { ChevronUp, ShieldUser, UserCog } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { usePathname } from "next/navigation";

const excludedPathnames = ["/registration/phase-1", "/registration/phase-2"];

export function AppSidebar() {
  const pathname = usePathname();

  if (excludedPathnames.includes(pathname)) return null;

  return (
    <Sidebar dir="rtl" side="right" collapsible="icon">
      <SidebarHeader>
        <SidebarTrigger />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <Collapsible defaultOpen={true} className="group/collapsible">
            <SidebarGroup>
              <SidebarGroupLabel asChild>
                <CollapsibleTrigger>
                  <span>الدورات</span>
                  <ChevronUp className="mr-auto transition-transform group-data-[state=open]/collapsible:rotate-180"></ChevronUp>
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip="الأدوار">
                      <Link href="/trainings">
                        <ShieldUser />
                        <span className="text-lg">ادارة الدورات</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip="حسابات المستخدمين">
                      <Link href="/trainings/create">
                        <UserCog />
                        <span className="text-lg">انشاء دورة جديدة</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel asChild>
                <CollapsibleTrigger>
                  <span>الاعدادات</span>
                  <ChevronUp className="mr-auto transition-transform group-data-[state=open]/collapsible:rotate-180"></ChevronUp>
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip="الأدوار">
                      <Link href="/settings/roles">
                        <ShieldUser />
                        <span className="text-lg">الأدوار</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip="حسابات المستخدمين">
                      <Link href="/settings/users">
                        <UserCog />
                        <span className="text-lg">حسابات المستخدمين</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenuItem>
          <SidebarMenuButton asChild tooltip="تسجيل الخروج">
            <LogoutButton />
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarFooter>
    </Sidebar>
  );
}

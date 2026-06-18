"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { InternList } from "@/components/clothing/intern-list"
import { MeasurementStats } from "@/components/clothing/measurements-stats"
import { Ruler, Users, CheckCircle, AlertCircle } from "lucide-react"
import prisma from "@/services/prisma";
import { useState, useEffect } from "react";
export function ClothingDashboard() {


 
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">مصلحة الملابس</h2>
      </div>
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
          <TabsTrigger value="interns">المتدربين</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">إجمالي المتدربين</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">100</div>
                <p className="text-xs text-muted-foreground">متدربين مسجلين في الدورة الحالية</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">تم أخذ قياساتهم</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">78</div>
                <p className="text-xs text-muted-foreground">65% من إجمالي المتدربين</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">في انتظار القياسات</CardTitle>
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">42</div>
                <p className="text-xs text-muted-foreground">35% من إجمالي المتدربين</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">المقاس الأكثر شيوعًا</CardTitle>
                <Ruler className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">42</div>
                <p className="text-xs text-muted-foreground">للأحذية</p>
              </CardContent>
            </Card>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>المتدربين الأخيرين</CardTitle>
                <CardDescription>آخر 5 متدربين تم أخذ قياساتهم</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "أحمد محمد", date: "10 أبريل 2025" },
                    { name: "فاطمة علي", date: "9 أبريل 2025" },
                    { name: "محمد أحمد", date: "8 أبريل 2025" },
                    { name: "سارة خالد", date: "7 أبريل 2025" },
                    { name: "عمر حسن", date: "6 أبريل 2025" },
                  ].map((intern, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="text-sm font-medium leading-none">{intern.name}</p>
                      </div>
                      <div className="text-sm text-muted-foreground">{intern.date}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>إحصائيات المقاسات</CardTitle>
                <CardDescription>توزيع المقاسات الشائعة</CardDescription>
              </CardHeader>
              <CardContent>
                <MeasurementStats />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="interns">
          <Card>
            <CardHeader>
              <CardTitle>قائمة المتدربين</CardTitle>
              <CardDescription>قائمة بجميع المتدربين لأخذ قياسات الملابس</CardDescription>
            </CardHeader>
            <CardContent>
              <InternList />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

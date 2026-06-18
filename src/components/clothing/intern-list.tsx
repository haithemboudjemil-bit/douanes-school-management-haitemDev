"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search } from "lucide-react"
import { getInterns } from "@/actions/intern-actions"


export function InternList() {
  const [interns, setInterns] = useState<Intern[]>([]); // array of intern objects 
  const [searchQuery, setSearchQuery] = useState("")
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    async function fetchInterns() {
      try {
        // This would be a server action to fetch interns
        const data = await getInterns()
        setInterns(data)
      } catch (error) {
        console.error("Failed to fetch interns:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchInterns()
  }, [])

  const filteredInterns = interns.filter(
    (intern) =>
      intern.firstname.toLowerCase().includes(searchQuery.toLowerCase()) ||
      intern.lastname.toLowerCase().includes(searchQuery.toLowerCase()),
      
    )
    
 
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="البحث عن متدرب..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-4">جاري التحميل...</div>
      ) : (
        <div className="border rounded-md">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>الرقم</TableHead>
                <TableHead>الاسم</TableHead>
                <TableHead>اللقب</TableHead>
                <TableHead>حالة القياسات</TableHead>
                <TableHead className="text-right">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInterns.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center">
                    لا يوجد متدربين
                  </TableCell>
                </TableRow>
              ) : (
                filteredInterns.map((intern) => (
                  <TableRow key={intern.id}>
                    <TableCell>{intern.id}</TableCell>
                    <TableCell>{intern.firstname}</TableCell>
                    <TableCell>{intern.lastname}</TableCell>
                    <TableCell>

                 
                      {intern.clothingMeasurement && intern.clothingMeasurement.length > 0 ? (
                        <span className="text-green-600 font-medium">تم أخذ القياسات</span>
                        
                      ) : (
                        <span className="text-red-600 font-medium">لم يتم أخذ القياسات</span>
                      )}
                    </TableCell>
                    
                    <TableCell className="text-right">
                      <Button
                        onClick={() => router.push(`/clothing/measurements/${intern.id}`)}
                        variant="outline"
                        size="sm"
                      >
                        {intern.clothingMeasurement && intern.clothingMeasurement.length > 0 ? "تعديل القياسات" : "أخذ القياسات"}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}

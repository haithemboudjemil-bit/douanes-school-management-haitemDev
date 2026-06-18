"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { saveClothingMeasurements } from "@/actions/clothing-actions"
import { toast } from "@/components/ui/use-toast"
import { clothingMeasurementSchema } from "@/validations/measurements_validation"
import { z } from "zod"


export function ClothingMeasurementForm({ intern }:any) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)



  const clothingMeasurementSchema = z.object({
    toise: z.number({ required_error: "القياس مطلوب" }),
    casquette: z.number({ required_error: "قياس القبعة مطلوب" }),
    chemise: z.number({ required_error: "قياس القميص مطلوب" }),
    pantalon: z.number({ required_error: "قياس البنطال مطلوب" }),
    vest: z.number({ required_error: "قياس السترة مطلوب" }),
    manteau: z.number({ required_error: "قياس المعطف مطلوب" }),
    chaussure: z.number({ required_error: "قياس الحذاء مطلوب" }),
    gants: z.number({ required_error: "قياس القفازات مطلوب" }),
    jupe: z.number({ required_error: "قياس التنورة مطلوب" }),
    chandail: z.number({ required_error: "قياس الكنزة مطلوب" }),
    anorak: z.number({ required_error: "قياس المعطف الثقيل مطلوب" }),
  })
  // Initialize form with existing measurements or defaults
  const [measurements, setMeasurements] = useState({
    toise: intern.clothingMeasurement?.toise || 0,
    casquette: intern.clothingMeasurement?.casquette || 0,
    chemise: intern.clothingMeasurement?.chemise || 0,
    pantalon: intern.clothingMeasurement?.pantalon || 0,
    vest: intern.clothingMeasurement?.vest || 0,
    manteau: intern.clothingMeasurement?.manteau || 0,
    chaussure: intern.clothingMeasurement?.chaussure || 0,
    gants: intern.clothingMeasurement?.gants || 0,
    jupe: intern.clothingMeasurement?.jupe || 0,
    chandail: intern.clothingMeasurement?.chandail || 0,
    anorak: intern.clothingMeasurement?.anorak || 0,
  })

  const [errors, setErrors] = useState<any>({})

 


  const handleChange = (e:any) => {
    const { name, value } = e.target
    setMeasurements((prev) => ({
      ...prev,
      [name]: Number.parseInt(value) || 0,
    }))
  }

  const handleSubmit = async (e:any) => {
    e.preventDefault()
    setLoading(true)
    setErrors({}) // Clear previous errors

    try {

       // Validate all measurements before submitting
       clothingMeasurementSchema.parse(measurements)
      
      await saveClothingMeasurements(intern.id, measurements)

     toast({
        title: "تم الحفظ بنجاح",
        description: "تم حفظ قياسات الملابس بنجاح",
      })

      console.log('save clothing measurements')
      router.push("/clothing")
      router.refresh()

    }  catch (error) {
      // If validation fails, set the errors for each field
      if (error instanceof z.ZodError) {
        const fieldErrors: any = {}
        error.errors.forEach((err) => {
          const field = err.path[0]
          fieldErrors[field] = err.message // Set the error message for each invalid field
        })
        setErrors(fieldErrors)
      }

      // Show error toast if validation fails
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء حفظ القياسات",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }



 
      
   
  return (
    <Card>
      <CardHeader>
        <CardTitle>قياسات الملابس</CardTitle>
        <CardDescription>
          أدخل قياسات الملابس للمتدرب {intern.firstname} {intern.lastname}
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="toise">القامة (سم)</Label>
              <Input id="toise" name="toise" type="number" value={measurements?.toise || "" } onChange={handleChange}  />
              
            </div>

            <div className="space-y-2">
              <Label htmlFor="casquette">القبعة (مقاس)</Label>
              <Input
                id="casquette"
                name="casquette"
                type="number"
                value={measurements?.casquette || ""}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="chemise">القميص (مقاس)</Label>
              <Input id="chemise" name="chemise" type="number" value={measurements?.chemise || ""} onChange={handleChange} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pantalon">البنطلون (مقاس)</Label>
              <Input
                id="pantalon"
                name="pantalon"
                type="number"
                value={measurements?.pantalon || ""}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="vest">السترة (مقاس)</Label>
              <Input id="vest" name="vest" type="number" value={measurements?.vest || ""} onChange={handleChange} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="manteau">المعطف (مقاس)</Label>
              <Input id="manteau" name="manteau" type="number" value={measurements?.manteau || ""} onChange={handleChange} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="chaussure">الحذاء (مقاس)</Label>
              <Input
                id="chaussure"
                name="chaussure"
                type="number"
                value={measurements?.chaussure || ""}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gants">القفازات (مقاس)</Label>
              <Input id="gants" name="gants" type="number" value={measurements?.gants || ""} onChange={handleChange} />
            </div>

            {intern.sex === false && (
              <div className="space-y-2">
                <Label htmlFor="jupe">التنورة (مقاس)</Label>
                <Input id="jupe" name="jupe" type="number" value={measurements?.jupe || ""} onChange={handleChange} />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="chandail">الكنزة (مقاس)</Label>
              <Input
                id="chandail"
                name="chandail"
                type="number"
                value={measurements?.chandail || ""}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="anorak">السترة الشتوية (مقاس)</Label>
              <Input id="anorak" name="anorak" type="number" value={measurements?.anorak || ""} onChange={handleChange} />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button type="button" variant="outline" onClick={() => router.push("/clothing")} disabled={loading}>
            إلغاء
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? "جاري الحفظ..." : "حفظ القياسات"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}

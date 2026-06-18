"use server"
import prisma from "@/services/prisma";
import { z } from "zod";
import { revalidatePath } from "next/cache"

import {
  REQUIRED_DOCUMENTS_FOR_REGISTRATION,
  STUDENT_STATUS,
} from "@/lib/constants";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";


// Zod schema for clothing measurements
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
});



export async function saveClothingMeasurements(internId:number,measurements:ClothingMeasurementsInput) {

try {

 // Check if the intern exists
 const intern = await prisma.intern.findUnique({
    where: { id: internId },
    include: { clothingMeasurement: true },
  })

  if (!intern) {
    throw new Error("Intern not found")
  }

   // If measurements already exist, update them
   if (intern.clothingMeasurement) {
    await prisma.clothingMeasurement.update({
      where: { id: intern.clothingMeasurement.id },
      data:measurements ,
    })
  } else {
    // Otherwise, create new measurements
    await prisma.clothingMeasurement.create({
      data: {
        ...measurements,
        intern: {
          connect: { id: internId },
        },
      },
    })
  }

  revalidatePath("/dashboard/clothing");
  revalidatePath(`/dashboard/clothing/measurements/${internId}`);
  
  return { success: true }

} catch (error) {
  console.error("Error saving clothing measurements:", error)
  throw error
}


}





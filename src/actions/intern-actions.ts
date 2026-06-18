"use server"

import  prisma  from "@/services/prisma"

export async function getInterns() {
  try {
    const interns = await prisma.intern.findMany({
      include: {
        clothingMeasurement: true,
      },
      orderBy: {
        id: "asc",
      },
    })

    return interns.map(intern => ({
      ...intern,
      clothingMeasurement: intern.clothingMeasurement ? [intern.clothingMeasurement] : [], // Convert to array if not null
    }));
  } catch (error) {
    console.error("Error fetching interns:", error)
    throw error
  }
}

export async function getInternById(id:number) {
  try {
    const intern = await prisma.intern.findUnique({
      where: { id },
      include: {
        clothingMeasurement: true,
      },
    })

    return intern
  } catch (error) {
    console.error(`Error fetching intern with id ${id}:`, error)
    throw error
  }
}

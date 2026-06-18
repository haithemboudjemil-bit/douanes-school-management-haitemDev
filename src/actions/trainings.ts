"use server";

import prisma from "@/services/prisma";
import { z } from "zod";
import {
  REQUIRED_DOCUMENTS_FOR_REGISTRATION,
  STUDENT_STATUS,
} from "@/lib/constants";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

// Zod schema for Training Phase
const trainingPhaseSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(1, { message: "اسم المرحلة مطلوب" }),
  start_date: z
    .string()
    .transform((date) => new Date(date))
    .pipe(z.date({ required_error: "تاريخ بداية المرحلة مطلوب" })),
  end_date: z
    .string()
    .transform((date) => new Date(date))
    .pipe(z.date({ required_error: "تاريخ نهاية المرحلة مطلوب" })),
});

// Zod schema for Training
const trainingSchema = z.object({
  id: z.number().optional(),
  type: z.string().min(1, { message: "نوع الدورة مطلوب" }),
  start_date: z.date({ required_error: "تاريخ البداية مطلوب" }),
  end_date: z.date({ required_error: "تاريخ النهاية مطلوب" }),
  registration_start_date: z.date().optional(),
  registration_end_date: z.date().optional(),
  documents: z.array(z.string()).optional().default([]),
  phases: z.array(trainingPhaseSchema),
});

// Zod schema for Student
const studentSchema = z.object({
  id: z.number().optional(),
  firstname: z.string().min(1, { message: "الاسم مطلوب" }),
  lastname: z.string().min(1, { message: "اللقب مطلوب" }),
  training_id: z.number().optional(),
});

// Zod schema for Students array
const studentsSchema = z.array(studentSchema);

// Zod schema for Documents array
const documentsSchema = z.array(z.string());

// Zod schema for Training with Students
const trainingWithStudentsSchema = trainingSchema.extend({
  students: z.array(studentSchema).optional().default([]),
});

// Zod schema for Training ID
const trainingIdSchema = z.object({
  id: z.number(),
});

// Zod schema for Document
const documentSchema = z.object({
  name: z.string().min(1, { message: "اسم ��لمستند مطلوب" }),
});

// Create a new training
export async function createTraining(formData: FormData) {
  // Parse the form data
  const rawData = {
    type: formData.get("type") as string,
    start_date: new Date(formData.get("start_date") as string),
    end_date: new Date(formData.get("end_date") as string),
    phases: JSON.parse(formData.get("phases") as string),
    registration_start_date: formData.get("registration_start_date")
      ? new Date(formData.get("registration_start_date") as string)
      : undefined,
    registration_end_date: formData.get("registration_end_date")
      ? new Date(formData.get("registration_end_date") as string)
      : undefined,
  };

  // Validate with Zod
  const validatedData = trainingSchema.parse(rawData);

  try {
    // PRISMA CALL: Create a new training record
    const training = await prisma.training.create({
      data: {
        type: validatedData.type,
        start_date: validatedData.start_date,
        end_date: validatedData.end_date,
        registration_start_date: validatedData.registration_start_date,
        registration_end_date: validatedData.registration_end_date,
        documents: REQUIRED_DOCUMENTS_FOR_REGISTRATION,
        training_phase: {
          createMany: {
            data: validatedData.phases,
          },
        },
      },
    });

    // For demo purposes, we'll just log the data
    console.log("Creating training:", validatedData);

    return { success: true, data: training.id };
  } catch (error) {
    console.error("Error creating training:", error);
    return { success: false, error: "فشل في إنشاء الدورة التدريبية" };
  }
}

// Get all trainings
export async function getTrainings() {
  try {
    // PRISMA CALL: Get all trainings with their phases
    const trainings = await prisma.training.findMany({
      include: {
        training_phase: true,
        _count: { select: { interns: true } },
      },
    });

    return trainings;
  } catch (error) {
    console.error("Error fetching trainings:", error);
    return [];
  }
}

// Get a single training by ID
export async function getTraining(id: number) {
  try {
    // PRISMA CALL: Get a single training with its phases and students
    const training = await prisma.training.findUnique({
      where: { id },
      include: {
        training_phase: true,
        interns: {
          select: {
            id: true,
            firstname: true,
            lastname: true,
          },
        },
      },
    });

    return training;
  } catch (error) {
    console.error(`Error fetching training with ID ${id}:`, error);
    return null;
  }
}

// Delete a training
export async function deleteTraining(formData: FormData) {
  const rawData = {
    id: Number(formData.get("id")),
  };

  // Validate with Zod
  const validatedData = trainingIdSchema.parse(rawData);

  try {
    // PRISMA CALL: Delete a training and its related records
    await prisma.training.delete({
      where: { id: validatedData.id },
    });

    console.log("Deleting training with ID:", validatedData.id);

    return { success: true };
  } catch (error) {
    console.error(
      `Error deleting training with ID ${validatedData.id}:`,
      error
    );

    if ((error as PrismaClientKnownRequestError).code === "P2003")
      return {
        error: "لا يمكن حذف الدورة التدريبية لانها مرتبطة بمتربصين مسجلين",
      };

    return { error: "فشل في حذف الدورة التدريبية" };
  }
}

// Add students to a training
export async function addStudents(formData: FormData) {
  const trainingId = Number(formData.get("training_id"));
  const studentsData = JSON.parse(formData.get("students") as string);

  // Validate with Zod
  const validatedStudents = studentsSchema.parse(studentsData);

  try {
    await prisma.intern.createMany({
      data: validatedStudents.map((student) => ({
        firstname: student.firstname,
        lastname: student.lastname,
        training_id: trainingId,
        status: STUDENT_STATUS.NOT_ENROLLED,
        registration_status: 0,
      })),
    });

    console.log(
      "Adding students to training ID:",
      trainingId,
      validatedStudents
    );

    return { success: true };
  } catch (error) {
    console.error(
      `Error adding students to training with ID ${trainingId}:`,
      error
    );
    return { error: "فشل في إضافة الطلاب" };
  }
}

// Update documents for a training
export async function updateDocuments(formData: FormData) {
  const trainingId = Number(formData.get("trainingId"));
  const documentsData = JSON.parse(formData.get("documents") as string);

  // Validate with Zod
  const validatedDocuments = documentsSchema.parse(documentsData);

  try {
    // PRISMA CALL: Update documents for a training
    await prisma.training.update({
      where: { id: trainingId },
      data: {
        documents: validatedDocuments,
      },
    });

    console.log(
      "Updating documents for training ID:",
      trainingId,
      validatedDocuments
    );

    return { success: true };
  } catch (error) {
    console.error(
      `Error updating documents for training with ID ${trainingId}:`,
      error
    );
    return { error: "فشل في تحديث المستندات" };
  }
}

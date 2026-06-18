"use server";

import { revalidatePath } from "next/cache";
import prisma from "@/services/prisma";
import { REGISTRATION_STATUS } from "@/lib/constants";
import fs from "node:fs/promises";
import { saveUploadedFile } from "@/services/file-handler";

// Get trainings that are currently in registration phase
export async function getTrainingsInRegistration() {
  try {
    // PRISMA CALL: Get trainings in registration phase
    const now = new Date();
    const trainings = await prisma.training.findMany({
      where: {
        registration_start_date: { lte: now },
        registration_end_date: { gte: now },
      },
    });

    return trainings;
  } catch (error) {
    console.error("Error fetching trainings in registration:", error);
    return [];
  }
}

// Get interns by training ID
export async function getInternsByTraining(trainingId: number) {
  try {
    // PRISMA CALL: Get interns by training ID
    const interns = await prisma.intern.findMany({
      where: {
        training_id: trainingId,
        registration_status: REGISTRATION_STATUS.NOT_APPROVED,
      },
      include: {
        documents: true,
        registration_history: true,
      },
    });

    // Filter interns by training ID
    return interns.filter((intern) => intern.training_id === trainingId);
  } catch (error) {
    console.error(
      `Error fetching interns for training ID ${trainingId}:`,
      error
    );
    return [];
  }
}

// Get intern documents
export async function getInternDocuments(internId: number) {
  try {
    // PRISMA CALL: Get intern documents
    const documents = await prisma.document.findMany({
      where: {
        intern_id: internId,
      },
    });

    // Filter documents by intern ID
    return documents.filter((doc) => doc.intern_id === internId);
  } catch (error) {
    console.error(`Error fetching documents for intern ID ${internId}:`, error);
    return [];
  }
}

// Update document validity
export async function updateDocumentValidity(formData: FormData) {
  const documentId = Number(formData.get("documentId"));
  const valid = formData.get("valid") === "true";

  try {
    // PRISMA CALL: Update document validity
    await prisma.document.update({
      where: {
        id: documentId,
      },
      data: {
        valid,
      },
    });

    // PRISMA CALL: Create registration history entry
    const document = await prisma.document.findUnique({
      where: { id: documentId },
      include: { intern: true },
    });

    if (document && document.intern_id) {
      await prisma.registrationHistory.create({
        data: {
          date: new Date(),
          status: 1, // In review
          report: `تم تحديث حالة المستند "${document.name}" إلى ${
            valid ? "صالح" : "غير صالح"
          }`,
          intern_id: document.intern_id,
        },
      });
    }

    console.log(`Updating document ${documentId} validity to ${valid}`);

    revalidatePath("/registration/phase-1");
    return { success: true };
  } catch (error) {
    console.error(
      `Error updating document validity for document ID ${documentId}:`,
      error
    );
    return { error: "فشل في تحديث حالة المستند" };
  }
}

// Validate registration
export async function validateRegistration(formData: FormData) {
  const internId = Number(formData.get("internId"));

  try {
    // PRISMA CALL: Update intern registration status
    await prisma.intern.update({
      where: {
        id: internId,
      },
      data: {
        registration_status: REGISTRATION_STATUS.GUARD_POST_APPROVED, // Validated
        registration_history: {
          create: {
            date: new Date(),
            status: REGISTRATION_STATUS.GUARD_POST_APPROVED,
            report: "تم التحقق من التسجيل",
          },
        },
      },
    });

    console.log(`Validating registration for intern ${internId}`);

    return { success: true };
  } catch (error) {
    console.error(
      `Error validating registration for intern ID ${internId}:`,
      error
    );
    return { error: "فشل في التحقق من التسجيل" };
  }
}

// Upload document
export async function uploadDocument(formData: FormData) {
  const file = formData.get("file") as File;
  const internId = Number(formData.get("internId"));
  const documentName = formData.get("documentName") as string;

  try {
    const publicPath = await saveUploadedFile(file, documentName, internId);

    // PRISMA CALL: Check if document already exists
    const existingDocument = await prisma.document.findFirst({
      where: {
        intern_id: internId,
        name: documentName,
      },
    });

    let document;

    if (existingDocument) {
      // Update existing document
      document = await prisma.document.update({
        where: {
          id: existingDocument.id,
        },
        data: {
          path: publicPath,
          valid: false, // Reset validity on new upload
        },
      });
    } else {
      // Create new document
      document = await prisma.document.create({
        data: {
          name: documentName,
          path: publicPath,
          valid: false,
          intern_id: internId,
        },
      });
    }

    // PRISMA CALL: Create registration history entry
    await prisma.registrationHistory.create({
      data: {
        date: new Date(),
        status: 1, // In review
        report: `تم رفع مستند "${documentName}"`,
        intern_id: internId,
      },
    });

    console.log(`Uploading document ${documentName} for intern ${internId}`);

    return {
      success: true,
      document,
    };
  } catch (error) {
    console.error(`Error uploading document for intern ID ${internId}:`, error);
    return {
      error: `فشل في رفع المستند: ${
        error instanceof Error ? error.message : "خطأ غير معروف"
      }`,
    };
  }
}

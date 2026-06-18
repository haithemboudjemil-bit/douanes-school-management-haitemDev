import { z } from "zod";

// Zod schema for Training Phase
export const trainingPhaseSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(1, { message: "اسم المرحلة مطلوب" }),
  start_date: z.date({ required_error: "تاريخ البداية مطلوب" }),
  end_date: z.date({ required_error: "تاريخ النهاية مطلوب" }),
});

// Zod schema for Training
export const trainingSchema = z.object({
  id: z.number().optional(),
  type: z.string().min(1, { message: "نوع الدورة مطلوب" }),
  start_date: z.date({ required_error: "تاريخ البداية مطلوب" }),
  end_date: z.date({ required_error: "تاريخ النهاية مطلوب" }),
  registration_start_date: z.date().optional(),
  registration_end_date: z.date().optional(),
  documents: z.array(z.string()).optional().default([]),
});

// Zod schema for Intern
export const internSchema = z.object({
  id: z.number().optional(),
  firstname: z.string().min(1, { message: "الاسم الأول مطلوب" }),
  middlename: z.string().optional(),
  lastname: z.string().min(1, { message: "اللقب مطلوب" }),
  birthdate: z.date().optional(),
  birth_wilaya: z.number().optional(),
  sex: z.boolean().optional(),
  ad_hoc: z.string().optional(),
  photo: z.string().optional(),
  blood_type: z.number().optional(),
  height: z.number().optional(),
  weight: z.number().optional(),
  sports: z.array(z.string()).optional().default([]),
  family_situation: z.number().optional(),
  diplomas_and_qualifications: z.array(z.string()).optional().default([]),
  national_service_situation: z.number().optional(),
  personal_phone_number: z.string().optional(),
  personal_fix_number: z.string().optional(),
  email: z.string().email().optional(),
  status: z.number(),
  registration_status: z.number(),
  training_id: z.number().optional(),
});

// Zod schema for Document
export const documentSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(1, { message: "اسم المستند مطلوب" }),
  path: z.string().min(1, { message: "مسار المستند مطلوب" }),
  valid: z.boolean().default(false),
  intern_id: z.number().optional(),
});

// Zod schema for Registration History
export const registrationHistorySchema = z.object({
  id: z.number().optional(),
  date: z.date(),
  status: z.number(),
  report: z.string().optional(),
  intern_id: z.number().optional(),
});

// Zod schema for Students array
export const studentsSchema = z.array(internSchema);

// Zod schema for Documents array
export const documentsSchema = z.array(z.string());

// Zod schema for Training with Students
export const trainingWithStudentsSchema = trainingSchema.extend({
  interns: z.array(internSchema).optional().default([]),
});

// Zod schema for Training ID
export const trainingIdSchema = z.object({
  id: z.number(),
});


export const clothingMeasurementSchema = z.object({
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
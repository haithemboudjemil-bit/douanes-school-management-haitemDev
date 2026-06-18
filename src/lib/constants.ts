export const FAMILY_SITUATIONS = {
  SINGLE: "أعزب",
  MARRIED: "متزوج",
  DIVORCED: "مطلق",
};

export const FAMILY_SITUATIONS_PLURAL = {
  MARRIED: "متزوجين",
  DIVORCED: "مطلقين",
};

export const BLOOD_TYPES = {
  A_POSITIVE: "A+",
  A_NEGATIVE: "A-",
  B_POSITIVE: "B+",
  B_NEGATIVE: "B-",
  AB_POSITIVE: "AB+",
  AB_NEGATIVE: "AB-",
  O_POSITIVE: "O+",
  O_NEGATIVE: "O-",
};

export const PROMOTION_TYPES = {
  OPTIONAL: "ترقية اختيارية",
  EXCEPTIONAL: "ترقية استثنائية",
};

export const REGISTRATION_STATUS = {
<<<<<<< HEAD
  NOT_APPROVED: 0,
  GUARD_POST_APPROVED: 1, //"مقبول من طرف مركز المراقبة",
  DOCUMENT_CONTROL_COMISSION_APPROVED: 2, //"مقبول من طرف لجنة مراقبة الملفات",
  DOCTOR_APPROVED: 3, //"مقبول من طرف الطبيب",
  EQUIPEMENT_APPROVED: 4, //"مقبول من طرف مكتب المعدات",
=======
  GUARD_POST_APPROVED: "مقبول من طرف مركز المراقبة",
  DOCUMENT_CONTROL_COMISSION_APPROVED: "مقبول من طرف لجنة مراقبة الملفات",
  DOCTOR_APPROVED: "مقبول من طرف الطبيب",
  EQUIPEMENT_APPROVED: "مقبول من طرف مكتب المعدات",
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
};

export const SEX = {
  MALE: "ذكر",
  FEMALE: "أنثى",
};

export const STUDENT_STATUS = {
<<<<<<< HEAD
  INAPTE: 0, //"غير مؤهل طبيا",
  EXPELLED_MEDICALY: 1, //"مقصى لسبب طبي",
  EXPELLED_NEGATIVE_INVESTIGATIONS: 2, //"مقصى لسبب تحقيقات تأهيلية سلبية",
  EXPELLED_DISCIPLINARY: 3, //"مقصى لسبب تأديبي",
  ABANDONED: 4, //"متخلي عن التكوين",
  NOT_ENROLLED: 5, //"غير ملتحق",
  ENROLLED: 6, //"متابع للتكوين",
  DECEASED: 7, //"متوفي",
};

export const ACCOUNT_STATUS = {
  ACTIVE: "مفعل",
  SUSPENDED: "معطل",
};

export const PERMISSIONS = {
  CREATE_USER: 1,
  VIEW_USER: 2,
  UPDATE_USER: 3,
  DELETE_USER: 4,
  VIEW_ROLES: 5,
  CREATE_ROLE: 6,
  UPDATE_ROLE: 7,
  DELETE_ROLE: 8,
  REGISTRATION_PHASE_ONE: 9,
  REGISTRATION_PHASE_TWO: 10,
  REGISTRATION_PHASE_THREE: 11,
  REGISTRATION_PHASE_FOUR_CLOTHING: 12,
  REGISTRATION_PHASE_FOUR_ROOM: 13,
};

export const REQUIRED_DOCUMENTS_FOR_REGISTRATION = [];

export const TRAININGS = [
  "تكوين أولي",
  "تكوين تكميلي قبل الترقية",
  "تكوين قصير المدى",
  "تكوين متخصص",
];








export const ROLES = {
  ADMIN: {
    name: "مسؤول", // Arabic for "Admin"
    permissions: [
      PERMISSIONS.CREATE_USER,
      PERMISSIONS.VIEW_USER,
      PERMISSIONS.UPDATE_USER,
      PERMISSIONS.DELETE_USER,
      PERMISSIONS.VIEW_ROLES,
      PERMISSIONS.CREATE_ROLE,
      PERMISSIONS.UPDATE_ROLE,
      PERMISSIONS.DELETE_ROLE,
      PERMISSIONS.REGISTRATION_PHASE_ONE,
      PERMISSIONS.REGISTRATION_PHASE_TWO,
      PERMISSIONS.REGISTRATION_PHASE_THREE,
      PERMISSIONS.REGISTRATION_PHASE_FOUR_CLOTHING,
      PERMISSIONS.REGISTRATION_PHASE_FOUR_ROOM,
    ],
  },
  USER: {
    name: "مستخدم",
    permissions: [
      PERMISSIONS.VIEW_USER,
    ],
  },
};
=======
  INAPTE: "غير مؤهل طبيا",
  EXPELLED_MEDICALY: "مقصى لسبب طبي",
  EXPELLED_NEGATIVE_INVESTIGATIONS: "مقصى لسبب تحقيقات تأهيلية سلبية",
  EXPELLED_DISCIPLINARY: "مقصى لسبب تأديبي",
  ABANDONED: "متخلي عن التكوين",
  NOT_ENROLLED: "غير ملتحق",
  ENROLLED: "متابع للتكوين",
  DECEASED: "متوفي",
};

export const PERMISSIONS = {
  ALL: "*", // for dev only
  VIEW_USER: "VIEW_USER",
  CREATE_USER: "CREATE_USER",
  UPDATE_USER: "UPDATE_USER",
  DELETE_USER: "DELETE_USER",
  REGISTRATION_PHASE_ONE: "REGISTRATION_PHASE_ONE",
  REGISTRATION_PHASE_TWO: "REGISTRATION_PHASE_TWO",
  REGISTRATION_PHASE_THREE: "REGISTRATION_PHASE_THREE",
  REGISTRATION_PHASE_FOUR: "REGISTRATION_PHASE_FOUR",
};
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b

import { PrismaClient } from "@prisma/client";
<<<<<<< HEAD
import { PERMISSIONS } from "../src/lib/constants";

const prisma = new PrismaClient();

const adminPermissions = [
  PERMISSIONS.CREATE_USER,
  PERMISSIONS.VIEW_USER,
  PERMISSIONS.UPDATE_USER,
  PERMISSIONS.DELETE_USER,
  PERMISSIONS.VIEW_ROLES,
  PERMISSIONS.CREATE_ROLE,
  PERMISSIONS.UPDATE_ROLE,
  PERMISSIONS.DELETE_ROLE,
];


const ROLES = {
  ADMIN: {
    name: 'مسؤول',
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
};




const guardPostAgentPermissions = [PERMISSIONS.REGISTRATION_PHASE_ONE];
const FileMonitoringCommitteeAgentPermissions = [
  PERMISSIONS.REGISTRATION_PHASE_TWO,
];

const DoctorPermissions = [PERMISSIONS.REGISTRATION_PHASE_THREE];

const ClothingServiceAgentPermissions = [
  PERMISSIONS.REGISTRATION_PHASE_FOUR_CLOTHING,
];

const BarracksServiceAgentPermissions = [
  PERMISSIONS.REGISTRATION_PHASE_FOUR_ROOM,
];

async function main() {

  console.log("🌱 Seeding");
  const permissions = Object.values(PERMISSIONS).map((action) => ({
    id: action,
=======

const prisma = new PrismaClient();

export const PERMISSIONS = {
  VIEW_USER: "VIEW_USER",
  CREATE_USER: "CREATE_USER",
  UPDATE_USER: "UPDATE_USER",
  DELETE_USER: "DELETE_USER",
  REGISTRATION_PHASE_ONE: "REGISTRATION_PHASE_ONE",
  REGISTRATION_PHASE_TWO: "REGISTRATION_PHASE_TWO",
  REGISTRATION_PHASE_THREE: "REGISTRATION_PHASE_THREE",
  REGISTRATION_PHASE_FOUR: "REGISTRATION_PHASE_FOUR",
};

async function main() {
  const permissions = Object.values(PERMISSIONS).map((action) => ({
    action,
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
  }));

  await prisma.permission.createMany({ data: permissions });

<<<<<<< HEAD
 await prisma.role.upsert({
  where: { name: ROLES.ADMIN.name },
  update: {},
  create: {
    name: ROLES.ADMIN.name,
    permissions: {
      connect: ROLES.ADMIN.permissions.map((id) => ({ id })),
    },
  },
});


  await prisma.role.create({
    data: {
      name: "عامل مركز حراسة",
      permissions: {
        connect: guardPostAgentPermissions.map((permission) => ({
          id: permission,
        })),
      },
    },
  });

  await prisma.role.create({
    data: {
      name: "عامل لجنة مراقبة الملفات",
      permissions: {
        connect: FileMonitoringCommitteeAgentPermissions.map((permission) => ({
          id: permission,
        })),
      },
    },
  });

  await prisma.role.create({
    data: {
      name: "طبيب",
      permissions: {
        connect: DoctorPermissions.map((permission) => ({
          id: permission,
        })),
      },
    },
  });

  await prisma.role.create({
    data: {
      name: "عامل مصلحة الملابس",

      permissions: {
        connect: ClothingServiceAgentPermissions.map((id) => ({ id })),
      },

     
    },
  });

  await prisma.role.create({
    data: {
      name: "عامل مصلحة الثكنات",
      permissions: {
        connect: BarracksServiceAgentPermissions.map((permission) => ({
          id: permission,
        })),
=======
  await prisma.role.create({
    data: {
      name: "admin",
      permissions: {
        connect: [
          { action: PERMISSIONS.CREATE_USER },
          { action: PERMISSIONS.VIEW_USER },
          { action: PERMISSIONS.UPDATE_USER },
          { action: PERMISSIONS.DELETE_USER },
        ],
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
      },
    },
  });

  console.log("Seeding done!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
<<<<<<< HEAD



=======
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b

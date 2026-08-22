import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const ROLES = [
  { name: "ADMIN" as const, description: "Full system access — manages users, roles, and all modules" },
  { name: "FACULTY" as const, description: "Teaching staff — manages courses, grades, and student records" },
  { name: "STUDENT" as const, description: "Enrolled student — default role on self-registration" },
  { name: "RECRUITER" as const, description: "External recruiter — accesses placements module" },
  { name: "ALUMNI" as const, description: "Graduated student — accesses alumni network features" },
];

async function main() {
  console.log("Seeding roles...");

  for (const role of ROLES) {
    const result = await prisma.role.upsert({
      where: { name: role.name },
      update: {}, // don't overwrite existing description edits, just ensure it exists
      create: role,
    });
    console.log(`  - ${result.name} (${result.id})`);
  }

  console.log("Seed complete.");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
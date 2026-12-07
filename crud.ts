import prisma from "./lib/prisma";
import { Prisma } from "./generated/prisma/client";

async function createStudent() {
  const student = await prisma.students.create({
    data: { name: "Elvis", surname: "Moyo", email: `elvis${Date.now()}@gmail.com` },
  });
  console.log("Created:", student);
  return student;
}

async function createManyStudents() {
  const result = await prisma.students.createMany({
    data: [
      { name: "Tendai", surname: "Ncube", email: "tendai@gmail.com" },
      { name: "Rudo", surname: "Dube", email: "rudo@gmail.com" },
      { name: "Imran", surname: "Moyo", email: "imran@gmail.com" },
      { name: "Siyanda", surname: "Moyo", email: "siyanda@gmail.com" },
      { name: "Trevor", surname: "Moyo", email: "trevor@gmail.com" },
    ],
    skipDuplicates: true,
  });
  console.log("Created count:", result.count);
}

async function getAllStudents() {
  const students = await prisma.students.findMany({
    orderBy: { surname: "asc" },
  });
  console.log("All students:", students);
}

async function getStudentById(student_id: number) {
  const student = await prisma.students.findUnique({ where: { student_id } });
  console.log("By id:", student);
}

async function getStudentByEmail(email: string) {
  const student = await prisma.students.findUnique({ where: { email } });
  console.log("By email:", student);
}

async function searchStudents() {
  const students = await prisma.students.findMany({
    where: {
      OR: [
        { name: { contains: "el", mode: "insensitive" } },
        { surname: { startsWith: "M", mode: "insensitive" } },
      ],
    },
    skip: 0,
    take: 10,
    select: { student_id: true, name: true, email: true },
  });
  console.log("Search results:", students);
}

async function updateStudent(student_id: number, name: string) {
  const updated = await prisma.students.update({
    where: { student_id },
    data: { name },
  });
  console.log("Updated:", updated);
}

async function updateManyStudents() {
  const result = await prisma.students.updateMany({
    where: { surname: "Ncube" },
    data: { surname: "Ncube-Moyo" },
  });
  console.log("Updated count:", result.count);
}

async function upsertStudent() {
  const student = await prisma.students.upsert({
    where: { email: "elvis@gmail.com" },
    update: { name: "Elvis" },
    create: { name: "Elvis", surname: "Moyo", email: "elvis@gmail.com" },
  });
  console.log("Upserted:", student);
  return student;
}

async function deleteStudent(student_id: number) {
  const deleted = await prisma.students.delete({ where: { student_id } });
  console.log("Deleted:", deleted);
}

async function deleteManyStudents() {
  const result = await prisma.students.deleteMany({
    where: { surname: "Dube" },
  });
  console.log("Deleted count:", result.count);
}

async function countStudents() {
  const total = await prisma.students.count();
  console.log("Total students:", total);
}

async function main() {
  try {
    const elvis = await upsertStudent();
    await createManyStudents();

    await getAllStudents();
    await getStudentById(elvis.student_id);
    await getStudentByEmail("tendai@gmail.com");
    await searchStudents();

    await updateStudent(elvis.student_id, "Elvis Updated");
    await updateManyStudents();

    await countStudents();

    // await deleteStudent(elvis.student_id);
    // await deleteManyStudents();
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        console.error("Duplicate email: that email already exists");
      } else if (error.code === "P2025") {
        console.error("Record not found");
      } else {
        console.error("Prisma error:", error.code, error.message);
      }
    } else {
      console.error(error);
    }
  } finally {
    await prisma.$disconnect();
  }
}

main();
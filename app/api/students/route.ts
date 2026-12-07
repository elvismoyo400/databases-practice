import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

export async function GET() {
        const students = await prisma.students.findMany();
        return NextResponse.json(students);
    }
export async function POST(request: Request) {
    const data = await request.json();
    const student = await prisma.students.create({ data:{name: data.name, surname: data.surname, email: data.email} });
    return NextResponse.json(student);
}
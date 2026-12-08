import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

export async function GET() {
    try {
        const students = await prisma.students.findMany({
            orderBy: { student_id: "asc" },
        });
        return NextResponse.json(students);
    } catch (error) {
        console.error("Failed to load students", error);
        return NextResponse.json(
            { error: "Failed to load students" },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const data = await request.json();
        const name = typeof data.name === "string" ? data.name.trim() : "";
        const surname =
            typeof data.surname === "string" ? data.surname.trim() : "";
        const email =
            typeof data.email === "string"
                ? data.email.trim().toLowerCase()
                : "";

        if (!name || !surname || !email) {
            return NextResponse.json(
                { error: "Name, surname, and email are required" },
                { status: 400 }
            );
        }

        const student = await prisma.students.create({
            data: { name, surname, email },
        });
        return NextResponse.json(student, { status: 201 });
    } catch (error) {
        console.error("Failed to create student", error);
        return NextResponse.json(
            { error: "Failed to create student" },
            { status: 500 }
        );
    }
}
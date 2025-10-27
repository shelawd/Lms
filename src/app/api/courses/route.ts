import { NextResponse } from "next/server";
import { PrismaClient } from "@generated/prisma";

const prisma = new PrismaClient();

// Get all courses
export async function GET() {
    const courses = await prisma.course.findMany({ include: { modules: true }});
    return NextResponse.json(courses, { status: 200 });
}

// Post a new course
export async function POST(req: Request) {
    const { title, description } = await req.json();
    const newCourse = await prisma.course.create({ data: { title, description }});
    return NextResponse.json(newCourse, { status: 201});
}

// Put update a course
export async function PUT(req: Request) {
    const { id, title, description } = await req.json();
    const updatedCourse = await prisma.course.update({where: {id}, data: {title, description}});
    return NextResponse.json(updatedCourse, { status: 200 });
}

// Delete a course
export async function DELETE(req: Request) {
    const { id } = await req.json();
    await prisma.course.delete({ where: { id }});
    return NextResponse.json({ message: "Course deleted successfully" });
}
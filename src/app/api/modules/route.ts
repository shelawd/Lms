import { NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma";

const prisma = new PrismaClient();

// Get all modules
export async function GET() {
    const modules = await prisma.module.findMany({ include: { course: true}});
    return NextResponse.json(modules, { status: 200 });
}

// Post a new module
export async function POST(req: Request) {
    const { title, content, courseId } = await req.json();
    const newModule = await prisma.module.create({ data: { title, content, courseId } });
    return NextResponse.json(newModule, { status: 201 });
}

//Put update a module
export async function PUT(req: Request) {
    const { id, title, content } = await req.json();
    const updatedModule = await prisma.module.update({ where: { id }, data: { title, content } });
    return NextResponse.json(updatedModule, { status: 200 });
}

// Delete a module
export async function DELETE(req: Request) {
    const { id } = await req.json();
    await prisma.module.delete({ where: { id } });
    return NextResponse.json({ message: "Module deleted successfully" });
}
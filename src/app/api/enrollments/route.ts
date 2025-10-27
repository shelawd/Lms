import { NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma";

const prisma = new PrismaClient();

// Enroll user into a course
export async function POST(req: Request) {
  const { userId, courseId } = await req.json();
  const enrollment = await prisma.enrollment.create({
    data: { userId, courseId },
  });
  return NextResponse.json(enrollment, { status: 201 });
}

// GET user enrollments
export async function GET() {
  const enrollments = await prisma.enrollment.findMany({
    include: { user: true, course: true },
  });
  return NextResponse.json(enrollments);
}

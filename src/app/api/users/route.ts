import { NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma";


const prisma = new PrismaClient();

// GET
export async function GET() {
    try {
        const users = await prisma.user.findMany();
        return NextResponse.json(users, { status: 200})
    } catch (error: any) {
        console.error("Error fetching users:", error);
        return NextResponse.json(
            { error: "Failed to fetch users", detail: error.message },
            { status: 500 }
        );
    }
}

// POST
export async function POST(req: Request) {
    try {
        const { name, email, password } = await req.json();
        const newUser = await prisma.user.create({
            data: { name, email, password },
        });

        return NextResponse.json(newUser, { status: 201 });
    } catch (error) {
        console.error("Error creating user:", error);
        return NextResponse.json(
            { error: "Failed to create user" },
            { status: 500 }
        );
    }
}    

// PUT
export async function PUT(req: Request) {
    try {
        const { id, name, email, password } = await req.json();
        await prisma.user.update({
            where: { id },
            data: { name, email, password }, 
        });

        return NextResponse.json({ message: "Update user successfully"}, { status: 200 });
    } catch (error) {
        console.error("Error updating user:", error);
        return NextResponse.json(
            { error: "Failed to update user" },
            { status: 500 }
        );
    }
}

// DELETE
export async function DELETE(req: Request) {
    try {
        const { id } = await req.json();
        await prisma.user.delete({
            where: { id },
        });

        return NextResponse.json({ message: "User deleted successfully" }, { status: 200 });
    } catch (error) {
        console.error("Error deleting user:", error);
        return NextResponse.json(
            { error: "Failed to delete user" },
            { status: 500 }
        );
    }
}
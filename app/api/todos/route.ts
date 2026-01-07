import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const session = await auth.api.getSession({ headers: await headers() });
        
        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();

        const newTodo = await prisma.todo.create({
            data: {
                title: body.title,
                description: body.description,
                userId: session.user.id, 
                status: "draft",
            },
        });

        return NextResponse.json(newTodo);
    } catch (error) {
        return NextResponse.json({ error: "Failed to create todo" }, { status: 500 });
    }
}

export async function GET() {
    try {
        const session = await auth.api.getSession({ headers: await headers() });
        if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const user = session.user;

        if (user.role === "Admin" || user.role === "Manager") {
            const allTodos = await prisma.todo.findMany({ include: { user: true } });
            return NextResponse.json(allTodos);
        }

        const myTodos = await prisma.todo.findMany({ where: { userId: user.id } });
        return NextResponse.json(myTodos);
    } catch (error) {
        return NextResponse.json({ error: "Error fetching todos" }, { status: 500 });
    }
}
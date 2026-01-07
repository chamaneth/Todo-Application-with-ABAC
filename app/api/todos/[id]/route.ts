import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await auth.api.getSession({ headers: await headers() });
        if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const user = session.user;
        const todoId = Number(params.id); 

        const todo = await prisma.todo.findUnique({ where: { id: todoId } });
        if (!todo) return NextResponse.json({ error: "Not Found" }, { status: 404 });

        const isOwner = todo.userId === user.id;
        const isAdmin = user.role === "Admin";
        const isDraft = todo.status === "draft";

        if (isAdmin || (isOwner && isDraft)) {
            await prisma.todo.delete({ where: { id: todoId } });
            return NextResponse.json({ message: "Deleted" });
        }

        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    } catch (error) {
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}
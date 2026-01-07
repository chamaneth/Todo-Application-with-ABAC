import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { permissions } from "@/lib/permission"; // Import the object
import { auth } from "@/lib/auth"; // Import Better Auth server config
import { headers } from "next/headers";

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    // 1. Get the REAL user session from Better Auth
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = session.user as any; 
    const todoId = Number(params.id);

    // 2. Find the Todo
    const todo = await prisma.todo.findUnique({
      where: { id: todoId },
    });

    if (!todo) {
      return NextResponse.json({ error: "Todo not found" }, { status: 404 });
    }

    // 3. THE ABAC CHECK: Use permissions.canDelete instead of DeleteTodo
    // Note: We use the names exactly as defined in your permissions object
    if (!permissions.canDelete(user, todo as any)) {
      return NextResponse.json(
        { error: "Access Denied: You don't have permission to delete this." }, 
        { status: 403 }
      );
    }

    // 4. Delete it
    await prisma.todo.delete({
      where: { id: todoId },
    });

    return NextResponse.json({ message: "Deleted successfully!" });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
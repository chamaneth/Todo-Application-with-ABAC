import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// GET: Fetch the todos
export async function GET() {
  const todos = await prisma.todo.findMany({
    orderBy: { createdAt: "desc" }, // Show newest first
  });
  return NextResponse.json(todos);
}

// POST: Create a new todo
export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // For now, we use a hardcoded user ID 1 
    // This matches the "User" role we set up in our mock UI
    const newTodo = await prisma.todo.create({
      data: {
        title: body.title,
        description: "Task created by intern app",
        status: "draft", // Every new todo starts as a draft
        userId: 1,       // Hardcoded for now until Auth is added
      },
    });

    return NextResponse.json(newTodo);
  } catch (error) {
    return NextResponse.json({ error: "Could not create todo" }, { status: 500 });
  }
}
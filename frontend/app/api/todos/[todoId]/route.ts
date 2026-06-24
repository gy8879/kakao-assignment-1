import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8000";

type RouteContext = { params: Promise<{ todoId: string }> };

/** PUT /api/todos/[todoId] → FastAPI PUT /todos/{id} */
export async function PUT(request: NextRequest, context: RouteContext) {
  const { todoId } = await context.params;
  const body = await request.json();

  const res = await fetch(`${BACKEND_URL}/todos/${todoId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

/** DELETE /api/todos/[todoId] → FastAPI DELETE /todos/{id} */
export async function DELETE(_request: NextRequest, context: RouteContext) {
  const { todoId } = await context.params;

  const res = await fetch(`${BACKEND_URL}/todos/${todoId}`, {
    method: "DELETE",
  });
  return new NextResponse(null, { status: res.status });
}

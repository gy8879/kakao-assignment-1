import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8000";

/** GET /api/todos → FastAPI GET /todos (프록시) */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const filter = searchParams.get("filter");
  const search = searchParams.get("search");
  const date = searchParams.get("date");
  const weekStart = searchParams.get("weekStart");

  const url = new URL(`${BACKEND_URL}/todos`);
  if (filter) url.searchParams.set("filter", filter);
  if (search) url.searchParams.set("search", search);
  if (date) url.searchParams.set("date", date);
  if (weekStart) url.searchParams.set("week_start", weekStart);

  const res = await fetch(url.toString(), { cache: "no-store" });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

/** POST /api/todos → FastAPI POST /todos (프록시) */
export async function POST(request: NextRequest) {
  const body = await request.json();
  const res = await fetch(`${BACKEND_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

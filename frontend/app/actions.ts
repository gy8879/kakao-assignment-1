"use server";

import { isDateString } from "@/lib/date";
import { buildTodosUrl } from "@/lib/todos-url";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  parseTodo,
  parseTodoQuery,
  parseTodos,
  type Todo,
  type TodoCreateInput,
  type TodoFormState,
  type TodoQuery,
  type TodoUpdateInput,
} from "@/types/todo";

export type { Todo, TodoFormState, TodoQuery };

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8000";

function buildTodosApiUrl(query: TodoQuery): string {
  const url = new URL(`${BACKEND_URL}/todos`);
  url.searchParams.set("date", query.date);
  if (query.filter !== "all") {
    url.searchParams.set("filter", query.filter);
  }
  if (query.search) {
    url.searchParams.set("search", query.search);
  }
  return url.toString();
}

function buildWeekApiUrl(weekStart: string): string {
  const url = new URL(`${BACKEND_URL}/todos`);
  url.searchParams.set("week_start", weekStart);
  return url.toString();
}

function readQueryFromForm(formData: FormData): TodoQuery {
  return parseTodoQuery({
    filter: String(formData.get("filter") ?? "all"),
    search: String(formData.get("search") ?? ""),
    date: String(formData.get("date") ?? ""),
    weekStart: String(formData.get("weekStart") ?? ""),
  });
}

async function postTodo(body: TodoCreateInput): Promise<boolean> {
  const res = await fetch(`${BACKEND_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.ok;
}

/** 주간 Todo (개수 표시·기본 목록용) */
export async function getWeekTodos(weekStart: string): Promise<Todo[]> {
  if (!isDateString(weekStart)) {
    throw new Error("잘못된 주간 시작 날짜입니다.");
  }
  const res = await fetch(buildWeekApiUrl(weekStart), { cache: "no-store" });
  if (!res.ok) {
    throw new Error("주간 목록을 불러오지 못했습니다.");
  }
  return parseTodos(await res.json());
}

/** 선택 날짜 Todo (필터·검색은 FastAPI에서 처리) */
export async function getTodos(query: TodoQuery): Promise<Todo[]> {
  const res = await fetch(buildTodosApiUrl(query), { cache: "no-store" });
  if (!res.ok) {
    throw new Error("목록을 불러오지 못했습니다.");
  }
  return parseTodos(await res.json());
}

/** 단일 Todo 조회 (수정 페이지용) */
export async function getTodo(id: string): Promise<Todo | null> {
  const res = await fetch(`${BACKEND_URL}/todos/${id}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error("Todo를 불러오지 못했습니다.");
  }
  return parseTodo(await res.json());
}

/** 목록 페이지에서 Todo 추가 */
export async function addTodoOnList(
  _prevState: TodoFormState,
  formData: FormData
): Promise<TodoFormState> {
  const text = String(formData.get("text") ?? "").trim();
  if (!text) {
    return { error: "할 일을 입력해 주세요." };
  }

  const query = readQueryFromForm(formData);
  const ok = await postTodo({ text, date: query.date });
  if (!ok) {
    return { error: "추가에 실패했습니다." };
  }

  revalidatePath("/todos");
  return { error: "" };
}

/** Todo 생성 페이지용 */
export async function createTodo(
  _prevState: TodoFormState,
  formData: FormData
): Promise<TodoFormState> {
  const text = String(formData.get("text") ?? "").trim();
  if (!text) {
    return { error: "할 일을 입력해 주세요." };
  }

  const query = readQueryFromForm(formData);
  const ok = await postTodo({ text, date: query.date });
  if (!ok) {
    return { error: "추가에 실패했습니다." };
  }

  revalidatePath("/todos");
  redirect(buildTodosUrl(query));
}

/** 목록에서 인라인 텍스트 수정 */
export async function updateTodoText(id: number, text: string) {
  const trimmed = text.trim();
  if (!trimmed) {
    return false;
  }

  const res = await fetch(`${BACKEND_URL}/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: trimmed } satisfies TodoUpdateInput),
  });

  if (!res.ok) {
    return false;
  }

  revalidatePath("/todos");
  return true;
}

/** Todo 수정 페이지용 */
export async function updateTodo(
  id: number,
  _prevState: TodoFormState,
  formData: FormData
): Promise<TodoFormState> {
  const text = String(formData.get("text") ?? "").trim();
  if (!text) {
    return { error: "내용을 입력해 주세요." };
  }

  const res = await fetch(`${BACKEND_URL}/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text } satisfies TodoUpdateInput),
  });

  if (!res.ok) {
    return { error: "수정에 실패했습니다." };
  }

  revalidatePath("/todos");
  redirect(buildTodosUrl(readQueryFromForm(formData)));
}

/** 완료 / 진행 중 토글 */
export async function toggleTodo(id: number, completed: boolean) {
  const res = await fetch(`${BACKEND_URL}/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed } satisfies TodoUpdateInput),
  });
  if (res.ok) {
    revalidatePath("/todos");
  }
  return res.ok;
}

/** Todo 삭제 */
export async function deleteTodo(id: number) {
  const res = await fetch(`${BACKEND_URL}/todos/${id}`, { method: "DELETE" });
  if (res.ok) {
    revalidatePath("/todos");
  }
  return res.ok;
}

import type { Todo } from "@/types/todo";

/** 주간 Todo 목록에서 날짜별 개수 맵 (7번 filter 반복 방지) */
export function buildTodoCountsByDate(todos: Todo[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const todo of todos) {
    counts[todo.date] = (counts[todo.date] ?? 0) + 1;
  }
  return counts;
}

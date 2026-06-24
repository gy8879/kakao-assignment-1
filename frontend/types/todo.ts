import {
  getDateString,
  getMondayOfWeek,
  isDateString,
  parseDateString,
} from "@/lib/date";

/** API·DB와 맞춘 Todo 엔티티 */
export type Todo = {
  readonly id: number;
  text: string;
  completed: boolean;
  date: string;
};

/** 목록 필터 — URL 파라미터·API 쿼리에서 공통 사용 */
export type TodoFilter = "all" | "active" | "completed";

/** 목록 조회 조건 */
export type TodoQuery = {
  filter: TodoFilter;
  search: string;
  date: string;
  weekStart: string;
};

/** POST /todos 요청 body */
export type TodoCreateInput = {
  text: string;
  date: string;
};

/** PUT /todos/{id} 요청 body (부분 수정) */
export type TodoUpdateInput = {
  text?: string;
  completed?: boolean;
  date?: string;
};

/** Server Action 폼 반환 상태 */
export type TodoFormState = {
  error: string;
};

export function createDefaultTodoQuery(): TodoQuery {
  const date = getDateString(new Date());
  return {
    filter: "all",
    search: "",
    date,
    weekStart: getMondayOfWeek(parseDateString(date)),
  };
}

export const DEFAULT_TODO_QUERY: TodoQuery = createDefaultTodoQuery();

export const TODO_FILTER_OPTIONS: ReadonlyArray<{
  value: TodoFilter;
  label: string;
}> = [
  { value: "all", label: "전체" },
  { value: "active", label: "진행 중" },
  { value: "completed", label: "완료" },
];

const TODO_FILTERS: readonly TodoFilter[] = ["all", "active", "completed"];

export function isTodoFilter(value: string | null | undefined): value is TodoFilter {
  return TODO_FILTERS.includes(value as TodoFilter);
}

export function parseTodoFilter(value: string | null | undefined): TodoFilter {
  return isTodoFilter(value) ? value : "all";
}

export function parseTodoQuery(params: {
  filter?: string;
  search?: string;
  date?: string;
  weekStart?: string;
}): TodoQuery {
  const defaults = createDefaultTodoQuery();
  const date = isDateString(params.date) ? params.date : defaults.date;
  const weekStart = isDateString(params.weekStart)
    ? params.weekStart
    : getMondayOfWeek(parseDateString(date));

  return {
    filter: parseTodoFilter(params.filter),
    search: params.search?.trim() ?? "",
    date,
    weekStart,
  };
}

export function getEmptyTodoMessage(
  query: TodoQuery,
  hasTodosOnDate: boolean
): string {
  if (query.search) return "검색 결과가 없습니다.";
  if (!hasTodosOnDate) return "이 날짜에 할 일이 없습니다.";
  if (query.filter === "active") return "진행 중인 할 일이 없습니다.";
  if (query.filter === "completed") return "완료된 할 일이 없습니다.";
  return "표시할 할 일이 없습니다.";
}

/** 필터·검색 시 서버 조회 필요 (도전 미션) */
export function needsServerListFilter(query: TodoQuery): boolean {
  return query.filter !== "all" || query.search.length > 0;
}

/** 주간 데이터에서 선택 날짜 Todo만 추출 */
export function filterTodosByDate(todos: Todo[], date: string): Todo[] {
  return todos.filter((todo) => todo.date === date);
}

function isTodo(value: unknown): value is Todo {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as Todo).id === "number" &&
    typeof (value as Todo).text === "string" &&
    typeof (value as Todo).completed === "boolean" &&
    typeof (value as Todo).date === "string"
  );
}

export function parseTodo(value: unknown): Todo {
  if (!isTodo(value)) {
    throw new Error("잘못된 Todo 데이터입니다.");
  }
  return value;
}

export function parseTodos(value: unknown): Todo[] {
  if (!Array.isArray(value)) {
    throw new Error("잘못된 Todo 목록입니다.");
  }
  return value.map(parseTodo);
}

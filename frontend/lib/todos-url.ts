import type { TodoQuery } from "@/types/todo";
import { getDateString, getMondayOfWeek, parseDateString } from "@/lib/date";

/** 목록·추가·수정 페이지 URL에 쿼리를 붙입니다 */
export function withTodosQuery(path: string, query: TodoQuery): string {
  const params = new URLSearchParams();
  if (query.filter !== "all") {
    params.set("filter", query.filter);
  }
  if (query.search.trim()) {
    params.set("search", query.search.trim());
  }
  const today = getDateString(new Date());
  if (query.date !== today) {
    params.set("date", query.date);
  }
  const defaultWeek = getMondayOfWeek(parseDateString(query.date));
  if (query.weekStart !== defaultWeek) {
    params.set("weekStart", query.weekStart);
  }
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
}

export function buildTodosUrl(query: TodoQuery) {
  return withTodosQuery("/todos", query);
}

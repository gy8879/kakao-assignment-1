import type { TodoQuery } from "@/types/todo";

/** 폼 hidden input — filter/search/date/weekStart 중복 제거 */
export default function QueryHiddenFields({ query }: { query: TodoQuery }) {
  return (
    <>
      <input type="hidden" name="filter" value={query.filter} />
      <input type="hidden" name="search" value={query.search} />
      <input type="hidden" name="date" value={query.date} />
      <input type="hidden" name="weekStart" value={query.weekStart} />
    </>
  );
}

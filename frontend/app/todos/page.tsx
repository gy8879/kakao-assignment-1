import { getWeekTodos, getTodos } from "@/app/actions";
import {
  filterTodosByDate,
  getEmptyTodoMessage,
  needsServerListFilter,
  parseTodoQuery,
} from "@/types/todo";
import DateNavigator from "./components/DateNavigator";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoToolbar from "./components/TodoToolbar";

type PageProps = {
  searchParams: Promise<{
    filter?: string;
    search?: string;
    date?: string;
    weekStart?: string;
  }>;
};

export default async function TodosPage({ searchParams }: PageProps) {
  const query = parseTodoQuery(await searchParams);
  const weekTodos = await getWeekTodos(query.weekStart);
  const todos = needsServerListFilter(query)
    ? await getTodos(query)
    : filterTodosByDate(weekTodos, query.date);
  const hasTodosOnDate = weekTodos.some((todo) => todo.date === query.date);
  const emptyMessage = getEmptyTodoMessage(query, hasTodosOnDate);

  return (
    <div className="mx-auto max-w-[520px] px-5 py-8 pb-12">
      <header className="mb-6">
        <h1 className="text-[1.75rem] font-bold text-[#672be0]">Todo</h1>
        <p className="mt-1 text-sm text-gray-500">오늘 할 일을 정리해 보세요</p>
      </header>

      <DateNavigator query={query} weekTodos={weekTodos} />

      <TodoForm query={query} />

      <TodoToolbar query={query} />

      <TodoList todos={todos} emptyMessage={emptyMessage} />
    </div>
  );
}

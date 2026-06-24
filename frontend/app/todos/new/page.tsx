import NewTodoForm from "./components/NewTodoForm";
import { parseTodoQuery } from "@/types/todo";

type PageProps = {
  searchParams: Promise<{ filter?: string; search?: string }>;
};

export default async function NewTodoPage({ searchParams }: PageProps) {
  const query = parseTodoQuery(await searchParams);

  return (
    <div className="mx-auto max-w-[520px] px-5 py-8">
      <header className="mb-6">
        <h1 className="text-[1.75rem] font-bold text-[#672be0]">새 할 일</h1>
        <p className="mt-1 text-sm text-gray-500">추가할 내용을 입력하세요</p>
      </header>

      <NewTodoForm query={query} />
    </div>
  );
}

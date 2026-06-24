import { getTodo } from "@/app/actions";
import { notFound } from "next/navigation";
import EditTodoForm from "./components/EditTodoForm";
import { parseTodoQuery } from "@/types/todo";

type PageProps = {
  params: Promise<{ todoId: string }>;
  searchParams: Promise<{ filter?: string; search?: string }>;
};

export default async function EditTodoPage({ params, searchParams }: PageProps) {
  const { todoId } = await params;
  const query = parseTodoQuery(await searchParams);
  const todo = await getTodo(todoId);

  if (!todo) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-[520px] px-5 py-8">
      <header className="mb-6">
        <h1 className="text-[1.75rem] font-bold text-[#672be0]">할 일 수정</h1>
        <p className="mt-1 text-sm text-gray-500">내용을 수정하세요</p>
      </header>

      <EditTodoForm todoId={todo.id} defaultText={todo.text} query={query} />
    </div>
  );
}

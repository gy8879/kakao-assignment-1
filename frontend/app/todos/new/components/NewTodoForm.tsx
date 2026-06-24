"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createTodo } from "@/app/actions";
import { buildTodosUrl } from "@/lib/todos-url";
import QueryHiddenFields from "../../components/QueryHiddenFields";
import { DEFAULT_TODO_QUERY, type TodoQuery } from "@/types/todo";

type Props = {
  query?: TodoQuery;
};

export default function NewTodoForm({ query = DEFAULT_TODO_QUERY }: Props) {
  const [state, formAction] = useActionState(createTodo, { error: "" });
  const backUrl = buildTodosUrl(query);

  return (
    <form action={formAction} className="space-y-4">
      <QueryHiddenFields query={query} />
      <input
        type="text"
        name="text"
        placeholder="할 일을 입력하세요"
        maxLength={200}
        autoComplete="off"
        className="w-full rounded-[10px] border-2 border-gray-200 px-4 py-3 text-base outline-none focus:border-[#672be0]"
      />
      {state.error && (
        <p className="text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}
      <div className="flex gap-2">
        <button
          type="submit"
          className="rounded-[10px] bg-[#672be0] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5624c4]"
        >
          추가
        </button>
        <Link
          href={backUrl}
          className="rounded-[10px] border-2 border-gray-200 px-5 py-3 text-sm text-gray-600 hover:border-[#672be0]"
        >
          취소
        </Link>
      </div>
    </form>
  );
}

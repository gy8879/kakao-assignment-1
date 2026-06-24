"use client";

import { useActionState, useEffect, useRef } from "react";
import { addTodoOnList } from "@/app/actions";
import QueryHiddenFields from "./QueryHiddenFields";
import type { TodoQuery } from "@/types/todo";

type Props = {
  query: TodoQuery;
};

export default function TodoForm({ query }: Props) {
  const [state, formAction, isPending] = useActionState(addTodoOnList, {
    error: "",
  });
  const inputRef = useRef<HTMLInputElement>(null);
  const wasPending = useRef(false);

  useEffect(() => {
    if (wasPending.current && !isPending && !state.error && inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.focus();
    }
    wasPending.current = isPending;
  }, [isPending, state.error]);

  return (
    <>
      <form action={formAction} className="mb-2 flex gap-2">
        <QueryHiddenFields query={query} />
        <input
          ref={inputRef}
          type="text"
          name="text"
          className="flex-1 rounded-[10px] border-2 border-gray-200 px-4 py-3 text-base outline-none focus:border-[#672be0]"
          placeholder="할 일을 입력하세요"
          autoComplete="off"
          maxLength={200}
          disabled={isPending}
        />
        <button
          type="submit"
          className="whitespace-nowrap rounded-[10px] bg-[#672be0] px-5 py-3 text-[0.95rem] font-semibold text-white hover:bg-[#5624c4] disabled:opacity-60"
          disabled={isPending}
        >
          추가
        </button>
      </form>

      {state.error && (
        <p className="mb-3 text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}
    </>
  );
}

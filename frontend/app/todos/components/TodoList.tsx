"use client";

import type { Todo } from "@/types/todo";
import TodoItem from "./TodoItem";

type Props = {
  todos: Todo[];
  emptyMessage: string;
};

export default function TodoList({ todos, emptyMessage }: Props) {
  if (todos.length === 0) {
    return (
      <p className="px-4 py-8 text-center text-sm text-gray-500">{emptyMessage}</p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

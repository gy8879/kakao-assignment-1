"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { deleteTodo, toggleTodo, updateTodoText } from "@/app/actions";
import type { Todo } from "@/types/todo";

type Props = {
  todo: Todo;
};

export default function TodoItem({ todo }: Props) {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [errorMessage, setErrorMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const startEdit = () => {
    setEditText(todo.text);
    setIsEditing(true);
  };

  const finishEdit = async () => {
    const ok = await updateTodoText(todo.id, editText);

    if (!ok && !editText.trim()) {
      setErrorMessage("내용을 입력해 주세요.");
      setTimeout(() => setErrorMessage(""), 2000);
    }

    setIsEditing(false);
    if (ok) {
      router.refresh();
    }
  };

  const handleToggle = async () => {
    const ok = await toggleTodo(todo.id, !todo.completed);
    if (ok) {
      router.refresh();
    }
  };

  const handleDelete = async () => {
    const ok = await deleteTodo(todo.id);
    if (ok) {
      router.refresh();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      inputRef.current?.blur();
    }
    if (e.key === "Escape") {
      setEditText(todo.text);
      inputRef.current?.blur();
    }
  };

  return (
    <li
      className={`flex flex-col gap-1 rounded-[10px] bg-white px-4 py-3 shadow-[0_4px_24px_rgba(103,43,224,0.08)] ${
        todo.completed ? "opacity-90" : ""
      }`}
    >
      <div className="flex items-center gap-2">
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            className="flex-1 rounded-md border-2 border-[#672be0] px-2 py-1 text-base outline-none"
            value={editText}
            maxLength={200}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={finishEdit}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <span
            className={`flex-1 break-words ${
              todo.completed ? "text-gray-500 line-through" : ""
            }`}
          >
            {todo.text}
          </span>
        )}

        {!isEditing && (
          <div className="flex shrink-0 gap-1.5">
            <button
              type="button"
              className="rounded-md bg-[rgba(103,43,224,0.12)] px-2.5 py-1.5 text-xs font-medium text-[#672be0] hover:bg-[#672be0] hover:text-white"
              onClick={startEdit}
            >
              수정
            </button>
            <button
              type="button"
              className="rounded-md bg-[rgba(103,43,224,0.12)] px-2.5 py-1.5 text-xs font-medium text-[#672be0] hover:bg-[#672be0] hover:text-white"
              onClick={handleToggle}
            >
              {todo.completed ? "취소" : "완료"}
            </button>
            <button
              type="button"
              className="rounded-md bg-red-100 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-600 hover:text-white"
              onClick={handleDelete}
            >
              삭제
            </button>
          </div>
        )}
      </div>
      {errorMessage && (
        <p className="text-sm text-red-600" role="alert">
          {errorMessage}
        </p>
      )}
    </li>
  );
}

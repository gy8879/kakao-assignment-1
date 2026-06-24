"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { buildTodosUrl } from "@/lib/todos-url";
import { TODO_FILTER_OPTIONS, type TodoFilter, type TodoQuery } from "@/types/todo";

type Props = {
  query: TodoQuery;
};

export default function TodoToolbar({ query }: Props) {
  const router = useRouter();
  const [search, setSearch] = useState(query.search);

  useEffect(() => {
    setSearch(query.search);
  }, [query.search]);

  const buildUrl = (filter: TodoFilter, q = search) =>
    buildTodosUrl({ ...query, filter, search: q });

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    router.push(buildUrl(query.filter, search));
  };

  return (
    <div className="mb-4 space-y-3">
      <nav className="flex gap-1.5" aria-label="할 일 필터">
        {TODO_FILTER_OPTIONS.map(({ value, label }) => {
          const isActive = query.filter === value;
          return (
            <Link
              key={value}
              href={buildUrl(value)}
              className={`flex-1 rounded-lg border-2 px-2 py-2 text-center text-sm transition-colors ${
                isActive
                  ? "border-[#672be0] bg-[#672be0] text-white"
                  : "border-gray-200 bg-white text-gray-500 hover:border-[#672be0] hover:text-[#672be0]"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="검색어를 입력하세요"
          className="flex-1 rounded-[10px] border-2 border-gray-200 px-4 py-2 text-sm outline-none focus:border-[#672be0]"
        />
        <button
          type="submit"
          className="rounded-[10px] bg-[#672be0] px-4 py-2 text-sm font-semibold text-white hover:bg-[#5624c4]"
        >
          검색
        </button>
      </form>
    </div>
  );
}

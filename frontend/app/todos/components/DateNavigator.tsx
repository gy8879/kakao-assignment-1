"use client";

import { useRouter } from "next/navigation";
import {
  addDays,
  formatDateLabel,
  formatWeekRange,
  getDateString,
  getMondayOfWeek,
  parseDateString,
} from "@/lib/date";
import { buildTodoCountsByDate } from "@/lib/todo-counts";
import { buildTodosUrl } from "@/lib/todos-url";
import type { Todo, TodoQuery } from "@/types/todo";

const WEEKDAYS = ["월", "화", "수", "목", "금", "토", "일"];

type Props = {
  query: TodoQuery;
  weekTodos: Todo[];
};

export default function DateNavigator({ query, weekTodos }: Props) {
  const router = useRouter();
  const today = getDateString(new Date());
  const countsByDate = buildTodoCountsByDate(weekTodos);

  const navigate = (patch: Partial<TodoQuery>) => {
    router.push(buildTodosUrl({ ...query, ...patch }));
  };

  const goToPrevDay = () => {
    const nextDate = addDays(query.date, -1);
    navigate({
      date: nextDate,
      weekStart: getMondayOfWeek(parseDateString(nextDate)),
    });
  };

  const goToNextDay = () => {
    const nextDate = addDays(query.date, 1);
    navigate({
      date: nextDate,
      weekStart: getMondayOfWeek(parseDateString(nextDate)),
    });
  };

  const goToToday = () => {
    const todayDate = getDateString(new Date());
    navigate({
      date: todayDate,
      weekStart: getMondayOfWeek(new Date()),
    });
  };

  const goToPrevWeek = () => {
    const nextWeek = addDays(query.weekStart, -7);
    navigate({ weekStart: nextWeek });
  };

  const goToNextWeek = () => {
    const nextWeek = addDays(query.weekStart, 7);
    navigate({ weekStart: nextWeek });
  };

  const selectDate = (dateStr: string) => {
    navigate({
      date: dateStr,
      weekStart: getMondayOfWeek(parseDateString(dateStr)),
    });
  };

  return (
    <>
      <section
        className="mb-4 flex items-center justify-between rounded-[10px] bg-white px-2 py-3 shadow-[0_4px_24px_rgba(103,43,224,0.08)]"
        aria-label="날짜 선택"
      >
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgba(103,43,224,0.12)] text-xl text-[#672be0] hover:bg-[#672be0] hover:text-white"
          onClick={goToPrevDay}
          aria-label="이전 날"
        >
          ‹
        </button>

        <div className="text-center">
          <p className="text-[1.05rem] font-semibold">
            {formatDateLabel(query.date)}
          </p>
          <button
            type="button"
            className="mt-0.5 px-2 py-0.5 text-xs text-[#672be0] hover:underline"
            onClick={goToToday}
          >
            오늘
          </button>
        </div>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgba(103,43,224,0.12)] text-xl text-[#672be0] hover:bg-[#672be0] hover:text-white"
          onClick={goToNextDay}
          aria-label="다음 날"
        >
          ›
        </button>
      </section>

      <section
        className="mb-4 rounded-[10px] bg-white p-3 shadow-[0_4px_24px_rgba(103,43,224,0.08)]"
        aria-label="주간 보기"
      >
        <div className="mb-3 flex items-center justify-between text-sm text-gray-500">
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgba(103,43,224,0.12)] text-xl text-[#672be0] hover:bg-[#672be0] hover:text-white"
            onClick={goToPrevWeek}
            aria-label="이전 주"
          >
            ‹
          </button>
          <span>{formatWeekRange(query.weekStart)}</span>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgba(103,43,224,0.12)] text-xl text-[#672be0] hover:bg-[#672be0] hover:text-white"
            onClick={goToNextWeek}
            aria-label="다음 주"
          >
            ›
          </button>
        </div>

        <ul className="flex gap-1.5 overflow-x-auto pb-1">
          {WEEKDAYS.map((weekday, i) => {
            const dateStr = addDays(query.weekStart, i);
            const d = parseDateString(dateStr);
            const isSelected = dateStr === query.date;
            const isToday = dateStr === today;
            const count = countsByDate[dateStr] ?? 0;

            return (
              <li key={dateStr}>
                <button
                  type="button"
                  onClick={() => selectDate(dateStr)}
                  className={`min-w-[3.25rem] flex-1 rounded-lg px-1 py-2 text-center transition-colors ${
                    isSelected
                      ? "border-2 border-[#672be0] bg-[rgba(103,43,224,0.12)]"
                      : "border-2 border-transparent bg-[#f8f7fc] hover:border-[rgba(103,43,224,0.12)]"
                  }`}
                >
                  <span className="block text-[0.65rem] uppercase text-gray-500">
                    {weekday}
                  </span>
                  <span
                    className={`my-0.5 block text-[0.95rem] font-semibold ${
                      isToday ? "font-bold text-[#672be0]" : ""
                    }`}
                  >
                    {d.getDate()}
                  </span>
                  <span className="block text-[0.65rem] text-gray-500">
                    {count}개
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

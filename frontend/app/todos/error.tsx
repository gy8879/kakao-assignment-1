"use client";

import Link from "next/link";

export default function TodosError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {

  return (
    <div className="mx-auto max-w-[520px] px-5 py-16 text-center">
      <h2 className="mb-2 text-lg font-semibold text-[#672be0]">
        목록을 불러오지 못했습니다
      </h2>
      <p className="mb-6 text-sm text-gray-500">
        백엔드 서버가 실행 중인지 확인해 주세요.
      </p>
      <div className="flex justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-[10px] bg-[#672be0] px-4 py-2 text-sm font-semibold text-white hover:bg-[#5624c4]"
        >
          다시 시도
        </button>
        <Link
          href="/todos"
          className="rounded-[10px] border-2 border-gray-200 px-4 py-2 text-sm text-gray-600 hover:border-[#672be0]"
        >
          목록으로
        </Link>
      </div>
    </div>
  );
}

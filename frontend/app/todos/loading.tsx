export default function TodosLoading() {
  return (
    <div className="mx-auto max-w-[520px] px-5 py-8">
      <div className="mb-6 h-8 w-24 animate-pulse rounded bg-gray-200" />
      <div className="mb-4 h-10 w-full animate-pulse rounded-[10px] bg-gray-200" />
      <div className="mb-4 flex gap-2">
        <div className="h-10 flex-1 animate-pulse rounded-lg bg-gray-200" />
        <div className="h-10 flex-1 animate-pulse rounded-lg bg-gray-200" />
        <div className="h-10 flex-1 animate-pulse rounded-lg bg-gray-200" />
      </div>
      <ul className="flex flex-col gap-2">
        {[1, 2, 3].map((i) => (
          <li
            key={i}
            className="h-14 animate-pulse rounded-[10px] bg-gray-200"
          />
        ))}
      </ul>
    </div>
  );
}

const FILTERS = [
  { value: 'all', label: '전체' },
  { value: 'active', label: '진행 중' },
  { value: 'completed', label: '완료' },
]

function FilterTabs({ currentFilter, onChangeFilter }) {
  return (
    <nav className="mb-4 flex gap-1.5" aria-label="할 일 필터">
      {FILTERS.map(({ value, label }) => {
        const isActive = currentFilter === value

        return (
          <button
            key={value}
            type="button"
            onClick={() => onChangeFilter(value)}
            className={`flex-1 rounded-lg border-2 px-2 py-2 text-sm transition-colors ${
              isActive
                ? 'border-[#672be0] bg-[#672be0] text-white'
                : 'border-gray-200 bg-white text-gray-500 hover:border-[#672be0] hover:text-[#672be0]'
            }`}
          >
            {label}
          </button>
        )
      })}
    </nav>
  )
}

export default FilterTabs

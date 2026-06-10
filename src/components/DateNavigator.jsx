import { addDays, formatDateLabel, formatWeekRange, getDateString, parseDateString } from '../utils/date'

const WEEKDAYS = ['월', '화', '수', '목', '금', '토', '일']

function DateNavigator({
  selectedDate,
  weekStartDate,
  onPrevDay,
  onNextDay,
  onToday,
  onPrevWeek,
  onNextWeek,
  onSelectDate,
  getTodoCountForDate,
}) {
  const today = getDateString(new Date())

  return (
    <>
      {/* 일간 뷰: 선택된 날짜 표시 및 이동 */}
      <section
        className="mb-4 flex items-center justify-between rounded-[10px] bg-white px-2 py-3 shadow-[0_4px_24px_rgba(103,43,224,0.08)]"
        aria-label="날짜 선택"
      >
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgba(103,43,224,0.12)] text-xl text-[#672be0] hover:bg-[#672be0] hover:text-white"
          onClick={onPrevDay}
          aria-label="이전 날"
        >
          ‹
        </button>

        <div className="text-center">
          <p className="text-[1.05rem] font-semibold">{formatDateLabel(selectedDate)}</p>
          <button
            type="button"
            className="mt-0.5 px-2 py-0.5 text-xs text-[#672be0] hover:underline"
            onClick={onToday}
          >
            오늘
          </button>
        </div>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgba(103,43,224,0.12)] text-xl text-[#672be0] hover:bg-[#672be0] hover:text-white"
          onClick={onNextDay}
          aria-label="다음 날"
        >
          ›
        </button>
      </section>

      {/* 주간 뷰 */}
      <section
        className="mb-4 rounded-[10px] bg-white p-3 shadow-[0_4px_24px_rgba(103,43,224,0.08)]"
        aria-label="주간 보기"
      >
        <div className="mb-3 flex items-center justify-between text-sm text-gray-500">
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgba(103,43,224,0.12)] text-xl text-[#672be0] hover:bg-[#672be0] hover:text-white"
            onClick={onPrevWeek}
            aria-label="이전 주"
          >
            ‹
          </button>
          <span>{formatWeekRange(weekStartDate)}</span>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgba(103,43,224,0.12)] text-xl text-[#672be0] hover:bg-[#672be0] hover:text-white"
            onClick={onNextWeek}
            aria-label="다음 주"
          >
            ›
          </button>
        </div>

        <ul className="flex gap-1.5 overflow-x-auto pb-1">
          {WEEKDAYS.map((weekday, i) => {
            const dateStr = addDays(weekStartDate, i)
            const d = parseDateString(dateStr)
            const isSelected = dateStr === selectedDate
            const isToday = dateStr === today
            const count = getTodoCountForDate(dateStr)

            return (
              <li key={dateStr}>
                <button
                  type="button"
                  onClick={() => onSelectDate(dateStr)}
                  className={`min-w-[3.25rem] flex-1 rounded-lg px-1 py-2 text-center transition-colors ${
                    isSelected
                      ? 'border-2 border-[#672be0] bg-[rgba(103,43,224,0.12)]'
                      : 'border-2 border-transparent bg-[#f8f7fc] hover:border-[rgba(103,43,224,0.12)]'
                  }`}
                >
                  <span className="block text-[0.65rem] uppercase text-gray-500">{weekday}</span>
                  <span
                    className={`my-0.5 block text-[0.95rem] font-semibold ${
                      isToday ? 'font-bold text-[#672be0]' : ''
                    }`}
                  >
                    {d.getDate()}
                  </span>
                  <span className="block text-[0.65rem] text-gray-500">{count}개</span>
                </button>
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}

export default DateNavigator

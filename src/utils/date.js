/** Date → "YYYY-MM-DD" (로컬 기준, 저장·비교용) */
export function getDateString(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/** "YYYY-MM-DD" → Date (로컬 자정) */
export function parseDateString(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number)
  return new Date(y, m - 1, d)
}

/** 해당 날짜가 속한 주의 월요일 */
export function getMondayOfWeek(date) {
  const d = new Date(date)
  const day = d.getDay()
  const diff = day === 0 ? -6 : 1 - day
  d.setDate(d.getDate() + diff)
  return getDateString(d)
}

/** 날짜 ± n일 */
export function addDays(dateStr, days) {
  const d = parseDateString(dateStr)
  d.setDate(d.getDate() + days)
  return getDateString(d)
}

/** 화면용 한국어 날짜 라벨 */
export function formatDateLabel(dateStr) {
  const d = parseDateString(dateStr)
  const today = getDateString(new Date())
  const weekdays = ['일', '월', '화', '수', '목', '금', '토']
  const base = `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${weekdays[d.getDay()]})`
  return dateStr === today ? `${base} · 오늘` : base
}

/** 주간 범위 라벨 (월~일) */
export function formatWeekRange(mondayStr) {
  const sundayStr = addDays(mondayStr, 6)
  const m = parseDateString(mondayStr)
  const s = parseDateString(sundayStr)
  return `${m.getMonth() + 1}/${m.getDate()} – ${s.getMonth() + 1}/${s.getDate()}`
}

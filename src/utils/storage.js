import { getMondayOfWeek } from './date'

const STORAGE_KEY = 'todos'
const WEEK_START_KEY = 'weekStartDate'

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

/** localStorage에서 Todo 목록 불러오기 */
export function loadTodosFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    if (!Array.isArray(parsed)) return []

    return parsed.filter(
      (t) => t && typeof t.id === 'string' && typeof t.text === 'string' && typeof t.date === 'string'
    )
  } catch {
    return []
  }
}

/** localStorage에 Todo 목록 저장하기 */
export function saveTodosToStorage(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

/** localStorage에서 주간 뷰 시작일(월요일) 불러오기 */
export function loadWeekStartDateFromStorage() {
  try {
    const raw = localStorage.getItem(WEEK_START_KEY)
    if (raw && DATE_PATTERN.test(raw)) return raw
  } catch {
    // fallback below
  }
  return getMondayOfWeek(new Date())
}

/** localStorage에 주간 뷰 시작일 저장하기 */
export function saveWeekStartDateToStorage(weekStartDate) {
  localStorage.setItem(WEEK_START_KEY, weekStartDate)
}

/** 고유 ID 생성 */
export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

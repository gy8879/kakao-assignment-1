const STORAGE_KEY = 'todos'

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

/** 고유 ID 생성 */
export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

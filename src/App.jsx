import { useEffect, useState } from 'react'
import DateNavigator from './components/DateNavigator'
import TodoForm from './components/TodoForm'
import FilterTabs from './components/FilterTabs'
import TodoList from './components/TodoList'
import { addDays, getDateString, getMondayOfWeek, parseDateString } from './utils/date'
import {
  generateId,
  loadTodosFromStorage,
  loadWeekStartDateFromStorage,
  saveTodosToStorage,
  saveWeekStartDateToStorage,
} from './utils/storage'

function App() {
  const [todos, setTodos] = useState(() => loadTodosFromStorage())
  const [selectedDate, setSelectedDate] = useState(() => getDateString(new Date()))
  const [currentFilter, setCurrentFilter] = useState('all')
  const [weekStartDate, setWeekStartDate] = useState(() => loadWeekStartDateFromStorage())
  const [errorMessage, setErrorMessage] = useState('')

  // todos가 바뀔 때마다 localStorage에 저장
  useEffect(() => {
    saveTodosToStorage(todos)
  }, [todos])

  // weekStartDate가 바뀔 때마다 localStorage에 저장
  useEffect(() => {
    saveWeekStartDateToStorage(weekStartDate)
  }, [weekStartDate])

  const showError = (message) => {
    setErrorMessage(message)
  }

  const hideError = () => {
    setErrorMessage('')
  }

  const addTodo = (text) => {
    const trimmed = text.trim()
    if (!trimmed) {
      showError('할 일을 입력해 주세요.')
      return false
    }

    hideError()
    setTodos((prev) => [
      ...prev,
      {
        id: generateId(),
        text: trimmed,
        completed: false,
        date: selectedDate,
      },
    ])
    return true
  }

  const updateTodoText = (id, newText) => {
    const trimmed = newText.trim()
    if (!trimmed) return false

    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: trimmed } : todo))
    )
    return true
  }

  const toggleTodoCompleted = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const goToPrevDay = () => {
    const nextDate = addDays(selectedDate, -1)
    setSelectedDate(nextDate)
    setWeekStartDate(getMondayOfWeek(parseDateString(nextDate)))
  }

  const goToNextDay = () => {
    const nextDate = addDays(selectedDate, 1)
    setSelectedDate(nextDate)
    setWeekStartDate(getMondayOfWeek(parseDateString(nextDate)))
  }

  const goToToday = () => {
    const today = getDateString(new Date())
    setSelectedDate(today)
    setWeekStartDate(getMondayOfWeek(new Date()))
  }

  const goToPrevWeek = () => {
    setWeekStartDate((prev) => addDays(prev, -7))
  }

  const goToNextWeek = () => {
    setWeekStartDate((prev) => addDays(prev, 7))
  }

  const selectDate = (dateStr) => {
    setSelectedDate(dateStr)
    setWeekStartDate(getMondayOfWeek(parseDateString(dateStr)))
  }

  const getVisibleTodos = () => {
    return todos
      .filter((todo) => todo.date === selectedDate)
      .filter((todo) => {
        if (currentFilter === 'active') return !todo.completed
        if (currentFilter === 'completed') return todo.completed
        return true
      })
  }

  const getTodoCountForDate = (dateStr) => {
    return todos.filter((todo) => todo.date === dateStr).length
  }

  const getEmptyStateMessage = () => {
    const onSelectedDate = todos.filter((todo) => todo.date === selectedDate)

    if (onSelectedDate.length === 0) {
      return '이 날짜에 할 일이 없습니다.'
    }
    if (currentFilter === 'active') {
      return '진행 중인 할 일이 없습니다.'
    }
    if (currentFilter === 'completed') {
      return '완료된 할 일이 없습니다.'
    }
    return '표시할 할 일이 없습니다.'
  }

  const visibleTodos = getVisibleTodos()

  return (
    <div className="mx-auto max-w-[520px] px-5 py-8 pb-12">
      <header className="mb-6">
        <h1 className="text-[1.75rem] font-bold text-[#672be0]">Todo</h1>
        <p className="mt-1 text-sm text-gray-500">오늘 할 일을 정리해 보세요</p>
      </header>

      <DateNavigator
        selectedDate={selectedDate}
        weekStartDate={weekStartDate}
        onPrevDay={goToPrevDay}
        onNextDay={goToNextDay}
        onToday={goToToday}
        onPrevWeek={goToPrevWeek}
        onNextWeek={goToNextWeek}
        onSelectDate={selectDate}
        getTodoCountForDate={getTodoCountForDate}
      />

      <TodoForm onAddTodo={addTodo} errorMessage={errorMessage} onHideError={hideError} />

      <FilterTabs currentFilter={currentFilter} onChangeFilter={setCurrentFilter} />

      <TodoList
        todos={visibleTodos}
        emptyMessage={getEmptyStateMessage()}
        onToggle={toggleTodoCompleted}
        onDelete={deleteTodo}
        onUpdateText={updateTodoText}
        onShowError={showError}
        onHideError={hideError}
      />
    </div>
  )
}

export default App

import { useRef } from 'react'

function TodoForm({ onAddTodo, errorMessage, onHideError }) {
  const inputRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = inputRef.current.value
    const success = onAddTodo(text)

    if (success) {
      inputRef.current.value = ''
      inputRef.current.focus()
    } else {
      inputRef.current.focus()
    }
  }

  const handleChange = () => {
    if (errorMessage) {
      onHideError()
    }
  }

  return (
    <>
      <form className="mb-2 flex gap-2" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          className="flex-1 rounded-[10px] border-2 border-gray-200 px-4 py-3 text-base outline-none focus:border-[#672be0]"
          placeholder="할 일을 입력하세요"
          autoComplete="off"
          maxLength={200}
          onChange={handleChange}
        />
        <button
          type="submit"
          className="whitespace-nowrap rounded-[10px] bg-[#672be0] px-5 py-3 text-[0.95rem] font-semibold text-white hover:bg-[#5624c4]"
        >
          추가
        </button>
      </form>

      {errorMessage && (
        <p className="mb-3 text-sm text-red-600" role="alert">
          {errorMessage}
        </p>
      )}
    </>
  )
}

export default TodoForm

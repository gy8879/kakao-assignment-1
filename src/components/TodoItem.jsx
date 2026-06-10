import { useEffect, useRef, useState } from 'react'

function TodoItem({ todo, onToggle, onDelete, onUpdateText, onShowError, onHideError }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const startEdit = () => {
    setEditText(todo.text)
    setIsEditing(true)
  }

  const finishEdit = () => {
    const ok = onUpdateText(todo.id, editText)

    if (!ok && !editText.trim()) {
      onShowError('내용을 입력해 주세요.')
      setTimeout(() => onHideError(), 2000)
    }

    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      inputRef.current?.blur()
    }
    if (e.key === 'Escape') {
      setEditText(todo.text)
      inputRef.current?.blur()
    }
  }

  return (
    <li
      className={`flex items-center gap-2 rounded-[10px] bg-white px-4 py-3 shadow-[0_4px_24px_rgba(103,43,224,0.08)] ${
        todo.completed ? 'opacity-90' : ''
      }`}
    >
      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          className="flex-1 rounded-md border-2 border-[#672be0] px-2 py-1 text-base outline-none"
          value={editText}
          maxLength={200}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={finishEdit}
          onKeyDown={handleKeyDown}
        />
      ) : (
        <span
          className={`flex-1 break-words ${
            todo.completed ? 'text-gray-500 line-through' : ''
          }`}
        >
          {todo.text}
        </span>
      )}

      {!isEditing && (
        <div className="flex shrink-0 gap-1.5">
          <button
            type="button"
            className="rounded-md bg-[rgba(103,43,224,0.12)] px-2.5 py-1.5 text-xs font-medium text-[#672be0] hover:bg-[#672be0] hover:text-white"
            onClick={startEdit}
          >
            수정
          </button>
          <button
            type="button"
            className="rounded-md bg-[rgba(103,43,224,0.12)] px-2.5 py-1.5 text-xs font-medium text-[#672be0] hover:bg-[#672be0] hover:text-white"
            onClick={() => onToggle(todo.id)}
          >
            {todo.completed ? '취소' : '완료'}
          </button>
          <button
            type="button"
            className="rounded-md bg-red-100 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-600 hover:text-white"
            onClick={() => onDelete(todo.id)}
          >
            삭제
          </button>
        </div>
      )}
    </li>
  )
}

export default TodoItem

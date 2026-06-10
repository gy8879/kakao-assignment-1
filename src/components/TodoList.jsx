import TodoItem from './TodoItem'

function TodoList({ todos, emptyMessage, onToggle, onDelete, onUpdateText, onShowError, onHideError }) {
  if (todos.length === 0) {
    return (
      <p className="px-4 py-8 text-center text-sm text-gray-500">{emptyMessage}</p>
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdateText={onUpdateText}
          onShowError={onShowError}
          onHideError={onHideError}
        />
      ))}
    </ul>
  )
}

export default TodoList

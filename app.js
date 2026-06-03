/**
 * Vanilla JS Todo 앱
 * - CRUD, 상태 필터, 일간/주간 뷰, localStorage 영속화
 */

const STORAGE_KEY = "todos";

// 앱 상태: 전체 Todo 배열, 선택 날짜, 필터, 주간 뷰 기준 주 시작일(월요일)
let todos = [];
let selectedDate = getDateString(new Date());
let currentFilter = "all";
let weekStartDate = getMondayOfWeek(new Date());

// DOM 요소
const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const errorMessage = document.getElementById("errorMessage");
const todoList = document.getElementById("todoList");
const emptyState = document.getElementById("emptyState");
const selectedDateLabel = document.getElementById("selectedDateLabel");
const prevDayBtn = document.getElementById("prevDayBtn");
const nextDayBtn = document.getElementById("nextDayBtn");
const todayBtn = document.getElementById("todayBtn");
const filterTabs = document.querySelectorAll(".filter-tab");
const weekDaysList = document.getElementById("weekDaysList");
const weekRangeLabel = document.getElementById("weekRangeLabel");
const prevWeekBtn = document.getElementById("prevWeekBtn");
const nextWeekBtn = document.getElementById("nextWeekBtn");

// ——— 날짜 유틸 ———

/** Date → "YYYY-MM-DD" (로컬 기준, 저장·비교용) */
function getDateString(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** "YYYY-MM-DD" → Date (로컬 자정) */
function parseDateString(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/** 해당 날짜가 속한 주의 월요일 */
function getMondayOfWeek(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return getDateString(d);
}

/** 날짜 ± n일 */
function addDays(dateStr, days) {
  const d = parseDateString(dateStr);
  d.setDate(d.getDate() + days);
  return getDateString(d);
}

/** 화면용 한국어 날짜 라벨 */
function formatDateLabel(dateStr) {
  const d = parseDateString(dateStr);
  const today = getDateString(new Date());
  const weekdays = ["일", "월", "화", "수", "목", "금", "토"];
  const base = `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${weekdays[d.getDay()]})`;
  return dateStr === today ? `${base} · 오늘` : base;
}

/** 주간 범위 라벨 (월~일) */
function formatWeekRange(mondayStr) {
  const sundayStr = addDays(mondayStr, 6);
  const m = parseDateString(mondayStr);
  const s = parseDateString(sundayStr);
  return `${m.getMonth() + 1}/${m.getDate()} – ${s.getMonth() + 1}/${s.getDate()}`;
}

// ——— localStorage ———

function loadTodosFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) {
      todos = [];
      return;
    }
    // 손상·형식이 다른 데이터는 제외 (새로고침 후 오류 방지)
    todos = parsed.filter(
      (t) => t && typeof t.id === "string" && typeof t.text === "string" && typeof t.date === "string"
    );
  } catch {
    todos = [];
  }
}

function saveTodosToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// ——— Todo 데이터 조작 ———

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function createTodo(text, date) {
  const todo = {
    id: generateId(),
    text: text.trim(),
    completed: false,
    date,
  };
  todos.push(todo);
  saveTodosToStorage();
  return todo;
}

function updateTodoText(id, newText) {
  const todo = todos.find((t) => t.id === id);
  if (!todo || !newText.trim()) return false;
  todo.text = newText.trim();
  saveTodosToStorage();
  return true;
}

function toggleTodoCompleted(id) {
  const todo = todos.find((t) => t.id === id);
  if (!todo) return;
  todo.completed = !todo.completed;
  saveTodosToStorage();
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  saveTodosToStorage();
}

/** 선택 날짜 + 현재 필터에 맞는 Todo */
function getVisibleTodos() {
  return todos
    .filter((t) => t.date === selectedDate)
    .filter((t) => {
      if (currentFilter === "active") return !t.completed;
      if (currentFilter === "completed") return t.completed;
      return true;
    });
}

function getTodoCountForDate(dateStr) {
  return todos.filter((t) => t.date === dateStr).length;
}

/** 목록이 비었을 때 상황에 맞는 안내 문구 */
function getEmptyStateMessage() {
  const onSelectedDate = todos.filter((t) => t.date === selectedDate);
  if (onSelectedDate.length === 0) {
    return "이 날짜에 할 일이 없습니다.";
  }
  if (currentFilter === "active") {
    return "진행 중인 할 일이 없습니다.";
  }
  if (currentFilter === "completed") {
    return "완료된 할 일이 없습니다.";
  }
  return "표시할 할 일이 없습니다.";
}

// ——— UI 메시지 ———

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
}

function hideError() {
  errorMessage.hidden = true;
  errorMessage.textContent = "";
}

// ——— 렌더링 ———

function renderDateNav() {
  selectedDateLabel.textContent = formatDateLabel(selectedDate);
}

function renderWeekView() {
  weekRangeLabel.textContent = formatWeekRange(weekStartDate);
  weekDaysList.innerHTML = "";

  const weekdays = ["월", "화", "수", "목", "금", "토", "일"];
  const today = getDateString(new Date());

  for (let i = 0; i < 7; i++) {
    const dateStr = addDays(weekStartDate, i);
    const d = parseDateString(dateStr);
    const li = document.createElement("li");
    li.className = "week-day";
    if (dateStr === selectedDate) li.classList.add("week-day--selected");
    if (dateStr === today) li.classList.add("week-day--today");

    const count = getTodoCountForDate(dateStr);
    li.innerHTML = `
      <span class="week-day__weekday">${weekdays[i]}</span>
      <span class="week-day__date">${d.getDate()}</span>
      <span class="week-day__count">${count}개</span>
    `;
    li.addEventListener("click", () => {
      selectedDate = dateStr;
      weekStartDate = getMondayOfWeek(parseDateString(dateStr));
      render();
    });
    weekDaysList.appendChild(li);
  }
}

function renderTodoList() {
  const visible = getVisibleTodos();
  todoList.innerHTML = "";

  if (visible.length === 0) {
    emptyState.textContent = getEmptyStateMessage();
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  visible.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item";
    if (todo.completed) li.classList.add("todo-item--completed");
    li.dataset.id = todo.id;

    const textSpan = document.createElement("span");
    textSpan.className = "todo-item__text";
    textSpan.textContent = todo.text;

    const actions = document.createElement("div");
    actions.className = "todo-item__actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-small";
    editBtn.textContent = "수정";
    editBtn.addEventListener("click", () => startEditTodo(li, todo));

    const completeBtn = document.createElement("button");
    completeBtn.type = "button";
    completeBtn.className = "btn-small";
    completeBtn.textContent = todo.completed ? "취소" : "완료";
    completeBtn.addEventListener("click", () => {
      toggleTodoCompleted(todo.id);
      render();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-small btn-small--danger";
    deleteBtn.textContent = "삭제";
    deleteBtn.addEventListener("click", () => {
      deleteTodo(todo.id);
      render();
    });

    actions.append(editBtn, completeBtn, deleteBtn);
    li.append(textSpan, actions);
    todoList.appendChild(li);
  });
}

/** 인라인 수정 모드 */
function startEditTodo(li, todo) {
  const textSpan = li.querySelector(".todo-item__text");
  const actions = li.querySelector(".todo-item__actions");
  const input = document.createElement("input");
  input.type = "text";
  input.className = "todo-item__text-input";
  input.value = todo.text;
  input.maxLength = 200;

  textSpan.replaceWith(input);
  actions.hidden = true;
  input.focus();
  input.select();

  const finishEdit = () => {
    const ok = updateTodoText(todo.id, input.value);
    if (!ok && !input.value.trim()) {
      showError("내용을 입력해 주세요.");
      setTimeout(hideError, 2000);
    }
    render();
  };

  input.addEventListener("blur", finishEdit);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") input.blur();
    if (e.key === "Escape") {
      input.value = todo.text;
      input.blur();
    }
  });
}

function renderFilterTabs() {
  filterTabs.forEach((tab) => {
    const isActive = tab.dataset.filter === currentFilter;
    tab.classList.toggle("filter-tab--active", isActive);
  });
}

function render() {
  renderDateNav();
  renderWeekView();
  renderFilterTabs();
  renderTodoList();
}

// ——— 이벤트 ———

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = todoInput.value;

  if (!text.trim()) {
    showError("할 일을 입력해 주세요.");
    todoInput.focus();
    return;
  }

  hideError();
  createTodo(text, selectedDate);
  todoInput.value = "";
  todoInput.focus();
  render();
});

prevDayBtn.addEventListener("click", () => {
  selectedDate = addDays(selectedDate, -1);
  weekStartDate = getMondayOfWeek(parseDateString(selectedDate));
  render();
});

nextDayBtn.addEventListener("click", () => {
  selectedDate = addDays(selectedDate, 1);
  weekStartDate = getMondayOfWeek(parseDateString(selectedDate));
  render();
});

todayBtn.addEventListener("click", () => {
  selectedDate = getDateString(new Date());
  weekStartDate = getMondayOfWeek(new Date());
  render();
});

prevWeekBtn.addEventListener("click", () => {
  weekStartDate = addDays(weekStartDate, -7);
  render();
});

nextWeekBtn.addEventListener("click", () => {
  weekStartDate = addDays(weekStartDate, 7);
  render();
});

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    currentFilter = tab.dataset.filter;
    render();
  });
});

// ——— 초기화 ———

loadTodosFromStorage();
weekStartDate = getMondayOfWeek(parseDateString(selectedDate));
render();

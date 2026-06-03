# 📝 과제 1. Vanilla JS로 Todo 앱 만들기

카카otech 1차 과제로 Vanilla JS Todo 앱을 구현했습니다.
HTML, CSS, JavaScript만 사용했고, AI 도구로 초안을 받은 뒤 직접 읽고 수정하면서 완성했습니다.

---

## 🚀 실행 방법

1. 저장소를 클론합니다
```bash
git clone https://github.com/gy8879/kakao-assignment-1.git
cd kakao-assignment-1
```
2. VS Code에서 `index.html`을 엽니다
3. Live Server로 실행합니다 (`index.html` 우클릭 → Open with Live Server)

> 파일을 더블클릭해서 `file://`로 열면 localStorage가 제대로 동작하지 않을 수 있어서, Live Server 사용을 권장합니다.

---

## 📁 프로젝트 구조
```
todo-vanilla/
├── index.html   # 앱 화면 구조 (입력창, 필터, 날짜/주간 뷰)
├── style.css    # UI 스타일 (메인 컬러 #672be0)
├── app.js       # Todo 로직, DOM 조작, localStorage
└── README.md
```

---

## ✅ 구현 기능

### 기본 미션
- 텍스트 입력 + 추가 버튼으로 Todo 생성 (빈 값이면 안내 메시지 표시)
- 목록에서 수정 / 완료 / 삭제 가능
- 완료된 항목은 취소선으로 구분
- 전체 · 진행 중 · 완료 탭으로 필터링 (선택된 탭 강조)
- 상단에서 날짜 이동, 선택한 날짜의 Todo만 표시
- Todo 추가·수정·삭제 시 `localStorage`에 자동 저장 (`JSON.stringify` / `JSON.parse`)

### 도전 미션
- 이번 주 월~일 날짜를 가로로 표시, 주차 이동 가능
- 날짜 클릭 시 해당 날 Todo만 보기, 날짜별 Todo 개수 표시

---

## 🛠️ 활용 스택

- `HTML` / `CSS` / `Vanilla JS`
- `Web Storage API` (localStorage)

---

## 📌 참고사항

- 본 과제는 AI 도구(ChatGPT, Claude 등)를 활용해 구현했어요
- 저장 데이터는 브라우저 개발자 도구(F12) → Application → Local Storage → `todos` 키에서 확인할 수 있습니다

# 📝 과제 2. React Todo 앱

카카오테크 캠퍼스 2차 과제로 Vanilla JS Todo 앱을 React 함수형 컴포넌트 구조로 마이그레이션했습니다.

---

## 🚀 실행 방법

1. 저장소를 클론합니다

```bash
git clone https://github.com/gy8879/kakao-assignment-2.git
cd kakao-assignment-2
git checkout week-02-권효정
```

2. 의존성을 설치합니다

```bash
npm install
```

3. 개발 서버를 실행합니다

```bash
npm run dev
```

4. 브라우저에서 `http://localhost:5173` 으로 접속합니다

---

## 📁 프로젝트 구조

```
todo-react/
├── src/
│   ├── components/
│   │   ├── DateNavigator.jsx   # 일간/주간 날짜 이동
│   │   ├── TodoForm.jsx        # Todo 추가 폼
│   │   ├── TodoList.jsx        # Todo 목록
│   │   ├── TodoItem.jsx        # 개별 Todo (수정/완료/삭제)
│   │   └── FilterTabs.jsx      # 전체/진행 중/완료 필터
│   ├── utils/
│   │   ├── date.js             # 날짜 유틸
│   │   └── storage.js          # localStorage 유틸
│   ├── App.jsx                 # 상태 관리 및 핸들러
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── README.md
```

---

## ✅ 구현 기능

### 기본 미션
- Todo 추가 (빈 값 입력 시 안내 메시지 표시)
- Todo 목록 조회
- Todo 완료/진행 중 토글
- Todo 수정 (인라인 편집, Enter 저장 / Esc 취소)
- Todo 삭제
- 전체 · 진행 중 · 완료 필터링
- 오늘 날짜 표시 및 이전/다음 날짜 이동
- 날짜별 Todo 분리 저장 및 표시
- `localStorage` 연동 (새로고침 후에도 데이터 유지)

### 도전 미션
- 주간 뷰 (월~일 날짜 표시, 주차 이동, 날짜별 Todo 개수)

---

## 🛠️ 활용 스택

- React 18
- Vite
- Tailwind CSS v4
- JavaScript
- Web Storage API (localStorage)

---

## 📌 참고사항

- 저장 데이터는 브라우저 개발자 도구(F12) → Application → Local Storage → `todos` 키에서 확인할 수 있습니다
- 1차 Vanilla 과제와 동일한 `todos` 키를 사용하므로, 같은 도메인에서 데이터가 호환됩니다

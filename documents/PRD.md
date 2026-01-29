# PRD LITE: 스마트 냉장고 매니저 (초간소화 버전)

**버전**: 0.1 (Lite MVP)
**작성일**: 2026-01-29
**목표**: 로그인 없음 / Supabase DB 직접 연동 / LLM 챗봇

---

## 1. 제품 개요

냉장고 재료를 Supabase에 저장/관리하고, 간단한 프롬프트 기반 LLM 챗봇으로 레시피를 추천받는 초경량 웹앱.

### 1.1 핵심 제약

- 로그인/회원가입 **없음** (단일 사용자, 공용 테이블)
- Supabase를 DB + API로 직접 사용 (별도 백엔드 없음)
- 챗봇은 단순 prompt → response 방식 (대화 히스토리 최소화)
- 레시피 평가/기록 기능 **제외** (Phase 2)

### 1.2 기능 범위 (2가지만)

| 기능 | 설명 | 우선순위 |
|------|------|----------|
| 재료 대시보드 | 재료 CRUD + 목록 조회 (Supabase) | P0 |
| LLM 챗봇 | 보유 재료 기반 레시피 추천 | P0 |

### 1.3 제외 기능

- ~~로그인/회원가입~~
- ~~레시피 저장/평가/레시피북~~
- ~~재료 차감 로직~~
- ~~데이터 내보내기/가져오기~~
- ~~검색/필터/정렬~~

---

## 2. 기능 상세

### 2.1 재료 대시보드

#### 재료 추가

**필수 입력**:
- 재료명 (텍스트)
- 수량 (숫자)
- 단위 (드롭다운: 개, g, ml, L, 큰술, 작은술)

**선택 입력**:
- 유통기한 (날짜)

**자동 처리**:
- `created_at`은 Supabase `now()`

#### 재료 목록

- 전체 재료 카드 리스트 (Supabase에서 직접 fetch)
- 재료명, 수량, 단위 표시
- 유통기한 3일 이내: 경고 배지
- 삭제 버튼
- 수량 증감 버튼 (+/-)

### 2.2 LLM 챗봇 (프롬프트 기반)

#### 동작 방식

1. 사용자가 텍스트 입력 (예: "오늘 뭐 해먹을까?")
2. 프론트엔드에서 Supabase로부터 현재 재료 목록 조회
3. 재료 목록 + 사용자 메시지를 system prompt에 포함하여 LLM API 호출
4. 응답을 화면에 표시

#### 시스템 프롬프트 (고정)

```
당신은 요리 추천 어시스턴트입니다.
사용자가 보유한 재료 목록을 기반으로 만들 수 있는 레시피를 추천해주세요.
각 레시피는 이름, 필요한 재료, 간단한 조리법, 예상 조리시간을 포함해주세요.
한국어로 답변하세요.

[보유 재료]
{ingredients_list}
```

#### 챗봇 UI

- 단순 대화창 (메시지 목록)
- 하단 입력창 + 전송 버튼
- 빠른 버튼 2개: "오늘 뭐 해먹을까?", "재료 목록 알려줘"
- 대화 히스토리: **메모리 내 (state)** — 새로고침 시 초기화

---

## 3. 화면 구성

### 3.1 페이지 (2개만)

| 페이지 | URL | 설명 |
|--------|-----|------|
| 홈 (챗봇) | `/` | 메인. LLM 챗봇 |
| 재료 관리 | `/ingredients` | 재료 CRUD 대시보드 |

### 3.2 네비게이션

- 하단 탭 바 2개: 홈(챗봇), 재료
- 모바일 퍼스트

### 3.3 레이아웃

```
┌─────────────────────────┐
│  헤더 (앱 이름)          │
├─────────────────────────┤
│                         │
│  메인 콘텐츠             │
│                         │
├─────────────────────────┤
│  [홈]  [재료]           │ ← 하단 탭
└─────────────────────────┘
```

---

## 4. 데이터베이스 (Supabase)

### 4.1 테이블: `ingredients`

```sql
CREATE TABLE ingredients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  quantity DECIMAL(10,2) NOT NULL CHECK (quantity >= 0),
  unit VARCHAR(20) NOT NULL,
  expiry_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

- user_id 없음 (단일 사용자)
- RLS 비활성화 (또는 anon 키로 전체 접근 허용)

### 4.2 Supabase 설정

- **Auth**: 사용하지 않음
- **RLS**: 비활성화 (또는 `true` 정책으로 모든 접근 허용)
- **API**: anon key로 직접 호출
- **테이블**: `ingredients` 1개만

```sql
-- RLS 비활성화 (개발용)
ALTER TABLE ingredients DISABLE ROW LEVEL SECURITY;
```

---

## 5. 기술 스택

| 영역 | 기술 | 이유 |
|------|------|------|
| 프레임워크 | Next.js (App Router) | 이미 프로젝트 초기화됨 |
| 스타일링 | Tailwind CSS | 빠른 UI 구현 |
| DB / API | Supabase (PostgreSQL) | 백엔드 없이 DB 직접 연동 |
| LLM | Claude API (Sonnet) | 레시피 추천 챗봇 |
| 배포 | Vercel | Next.js 기본 호스팅 |

---

## 6. 파일 구조

```
src/
├── app/
│   ├── layout.tsx          # 공통 레이아웃 + 하단 탭
│   ├── page.tsx            # 홈 (챗봇)
│   └── ingredients/
│       └── page.tsx        # 재료 관리
├── components/
│   ├── ChatWindow.tsx      # 챗봇 대화창
│   ├── ChatInput.tsx       # 챗봇 입력창
│   ├── IngredientCard.tsx  # 재료 카드
│   ├── IngredientForm.tsx  # 재료 추가 폼 (모달)
│   └── BottomNav.tsx       # 하단 탭
├── lib/
│   ├── supabase.ts         # Supabase 클라이언트
│   └── llm.ts              # LLM API 호출
└── types/
    └── index.ts            # 타입 정의
```

---

## 7. API 흐름

### 7.1 재료 CRUD (Supabase 직접 호출)

```typescript
// 조회
const { data } = await supabase.from('ingredients').select('*').order('created_at', { ascending: false });

// 추가
await supabase.from('ingredients').insert({ name, quantity, unit, expiry_date });

// 수량 수정
await supabase.from('ingredients').update({ quantity }).eq('id', id);

// 삭제
await supabase.from('ingredients').delete().eq('id', id);
```

### 7.2 LLM 챗봇 (API Route)

```
POST /api/chat
Body: { message: string }

1. Supabase에서 재료 목록 조회
2. system prompt에 재료 목록 삽입
3. Claude API 호출 (user message + system prompt)
4. 응답 반환
```

---

## 8. 구현 순서

### Step 1: 프로젝트 기본 세팅
- Supabase 프로젝트 연결 (env 설정)
- Supabase 클라이언트 초기화
- 하단 탭 네비게이션 + 레이아웃

### Step 2: 재료 대시보드
- `ingredients` 테이블 생성 (Supabase Dashboard)
- 재료 목록 조회 UI
- 재료 추가 폼 (모달)
- 수량 증감 / 삭제

### Step 3: LLM 챗봇
- `/api/chat` API Route 생성
- Claude API 연동
- 챗봇 UI (대화창 + 입력)
- 빠른 버튼

### Step 4: 마무리
- 유통기한 경고 배지
- 빈 상태 UI
- 로딩/에러 처리
- Vercel 배포

---

## 9. 환경 변수

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
ANTHROPIC_API_KEY=sk-ant-...
```

- Supabase 키는 `NEXT_PUBLIC_` (클라이언트에서 직접 호출)
- Anthropic 키는 서버 전용 (API Route에서만 사용)

---

## 10. 디자인 요약

기존 DESIGN.md의 디자인 시스템을 그대로 사용하되 범위를 축소:

- **컬러**: Primary (Indigo), Neutral (Gray), Warning (유통기한)
- **폰트**: Pretendard / System UI
- **카드**: `bg-white rounded-lg shadow-card p-4`
- **버튼**: Primary (`bg-primary-600`) / Secondary (`border`)
- **모달**: 재료 추가 폼 전용
- **토스트**: 성공/에러 알림

---

**이 문서의 범위**: Supabase 재료 대시보드 + LLM 챗봇 2가지 기능만.
레시피 저장, 평가, 로그인은 모두 Phase 2로 이관.

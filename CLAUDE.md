# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Smart Fridge Manager (Lite MVP) - 냉장고 재료를 관리하고 LLM 챗봇으로 레시피를 추천받는 모바일 퍼스트 웹앱.
No auth, single user, Supabase direct connection.

## Commands

```bash
npm run dev          # 개발 서버 (Turbopack)
npm run build        # 프로덕션 빌드
npm run start        # 프로덕션 서버
npm run lint         # ESLint
```

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript 5
- **Styling:** Tailwind CSS 4 (PostCSS plugin) + shadcn/ui
- **State:** Zustand (client state), React Query (server state)
- **Forms:** React Hook Form + Zod v4
- **DB/API:** Supabase (PostgreSQL) - no separate backend
- **LLM:** OpenAI API (server-side only via API Route)
- **Animation:** Framer Motion
- **Utilities:** date-fns, es-toolkit, ts-pattern, clsx + tailwind-merge

## Architecture

### Tailwind CSS 4 Configuration

No `tailwind.config.ts`. Theme configuration is in `src/app/globals.css` using `@theme` directive and CSS custom properties. Colors use HSL variables in `:root` and `.dark`.

### Providers (`src/app/providers.tsx`)

- `ThemeProvider` (next-themes) - dark mode via class strategy
- `QueryClientProvider` (React Query) - staleTime 60s default

### UI Components

`src/components/ui/` contains shadcn/ui components. Styling uses `cva` for variants and `cn()` from `@/lib/utils` for class merging.

### Path Alias

`@/*` → `./src/*`

## Code Architecture: Feature-Sliced Design (FSD)

### Layer Hierarchy (상위 → 하위)

```
app/        # 진입점, 전역 설정, 프로바이더, 라우팅
pages/      # 완전한 페이지 단위 (URL 경로와 1:1 매핑)
widgets/    # 독립적이고 조합 가능한 UI 블록 (헤더, 사이드바, 대시보드)
features/   # 사용자 상호작용 기능 (create-account, delete-comment)
entities/   # 비즈니스 도메인 데이터 구조 (user, product, order)
shared/     # 재사용 가능한 공용 코드 (api, config, lib, ui)
```

### Strict Rules

1. **계층 참조:** 상위 → 하위만 import 가능. 동급/역방향 금지.
   - `features/ → entities/ → shared/` (O)
   - `entities/ → features/` (X)
   - `features/A → features/B` (X)

2. **슬라이스 구조:** 각 슬라이스는 `model/`, `ui/`, `api/`, `lib/`, `index.ts` 세그먼트로 구성.

3. **Public API:** 각 슬라이스는 `index.ts`를 통해서만 명시적 named export. `export *` 금지.

4. **슬라이스 명명:** 동사+명사 형태 (예: `create-account`, `filter-transactions`).

## Database (Supabase)

4 tables, all RLS enabled:

| Table | Purpose |
|---|---|
| `ingredient` | 냉장고 재료 (name, quantity, unit, category, storage_type, expiry_date) |
| `recipe` | 저장된 레시피 (name, cooking_method, difficulty, rating 1-5) |
| `recipe_ingredient` | 레시피-재료 관계 (FK: recipe_id → recipe.id) |
| `chat_history` | 챗봇 대화 기록 (session_id, message, sender: user/bot, metadata jsonb) |

- All PKs: UUID with `gen_random_uuid()`
- `ingredient.quantity` CHECK >= 0, `recipe_ingredient.quantity` CHECK > 0
- `recipe.rating` CHECK 1-5
- `chat_history.sender` CHECK IN ('user', 'bot')

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
OPENAI_API_KEY=sk-...            # server only (API Routes)
```

## Pages

| Route | Description |
|---|---|
| `/` | 홈 - LLM 챗봇 (레시피 추천) |
| `/ingredients` | 재료 CRUD 대시보드 |

Navigation: Bottom tab bar (2 tabs), mobile-first.

## Design Principles

- Content-First, Minimal, Mobile-First
- Colors: Primary (Indigo), Neutral (Gray), Semantic (success/warning/error/info)
- Typography: Pretendard Variable / System UI fallback
- Cards: `bg-white rounded-lg shadow-card p-4`, 8pt grid spacing
- Animations: Subtle, 200-300ms only

## Key Documents

- `documents/PRD.md` - 제품 요구사항
- `documents/DESIGN.md` - 디자인 시스템 상세
- `documents/IA.md` - 정보 구조 및 사용자 흐름
- `documents/ERD.md` - 데이터베이스 설계
- `documents/openai_reference.md` - OpenAI API 레퍼런스

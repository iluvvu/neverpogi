# 🏗️ Smart Fridge Manager (Lite MVP) - IA 설계서

## 1. 사이트 맵 (Site Map)

전체 구조는 깊이(Depth)가 없는 **2-Page Flat Structure**입니다. 사용자는 하단 탭을 통해 두 화면을 즉시 오갈 수 있습니다.

```mermaid
graph TD
    Root[App Entry] --> Home
    Root --> Ingredients

    subgraph "탭 1: 레시피 추천 (Home)"
        Home[홈 / 챗봇]
        Home -->|Action| LLM_Request[레시피 생성 요청]
        Home -->|Display| Recipe_Result[추천 결과]
    end

    subgraph "탭 2: 냉장고 관리 (Ingredients)"
        Ingredients[재료 목록]
        Ingredients -->|Modal| Add_Ingredient[재료 추가]
        Ingredients -->|Action| Delete_Ingredient[재료 삭제]
    end

```

---

## 2. 사용자 흐름 (Primary User Flow)

가장 빈번하게 발생할 **"재료 확인 후 저녁 메뉴 결정"** 시나리오입니다.

1. **앱 실행:** 별도 스플래시나 로그인 없이 바로 `홈(Chatbot)` 진입.
2. **재료 확인:** 하단 탭 `재료 관리` 클릭하여 현재 보유 재료 확인.
3. **현행화 (Optional):** 없는 재료 삭제(Swipe) 혹은 장본 재료 추가(Modal).
4. **레시피 요청:** 하단 탭 `홈`으로 복귀 → "냉장고 털기 레시피 추천해줘" 버튼 클릭.
5. **결과 소비:** LLM이 생성한 레시피 확인 및 조리.

---

## 3. 네비게이션 구조 (Navigation Structure)

모바일 환경에서의 엄지손가락 접근성(Thumb zone)을 고려하여 **Bottom Navigation Bar (BNB)**를 채택합니다.

### 3.1 Global Navigation (Mobile & Desktop 공통)

| 위치 | 타입 | 구성 요소 | 동작 방식 |
| --- | --- | --- | --- |
| **화면 하단** | Fixed Tab Bar | **1. 홈 (Home)** | 챗봇 화면으로 전환 (Active State 표시) |
|  |  | **2. 냉장고 (Fridge)** | 재료 관리 화면으로 전환 |

> **설계 의도:** 햄버거 메뉴나 사이드바를 완전히 배제하여, 사용자가 고민할 선택지를 물리적으로 제거했습니다.

---

## 4. 페이지 계층 및 콘텐츠 구성 (Content Organization)

각 페이지는 스크롤 가능한 단일 뷰로 구성됩니다.

### 4.1 Page: 홈 (Home / Chatbot) - `Landing Page`

사용자가 앱을 켜자마자 만나는 화면입니다. 과거 기록(History)은 저장하지 않으므로, **"현재의 대화"**에만 집중합니다.

| 구역 (Zone) | 포함 정보/기능 | 우선순위 | 비고 |
| --- | --- | --- | --- |
| **Header** | 앱 타이틀 (로고) | Low | 단순 브랜딩 |
| **Chat Area** | LLM 응답 출력 영역 (Markdown 렌더링) | **High** | 스트리밍 텍스트 표시 |
| **Action Area** | **"레시피 추천받기" 버튼** (Floating or Fixed Bottom) | **Critical** | 클릭 시 DB의 재료 데이터를 LLM에 전송 |
| **Input (Option)** | 추가 요구사항 입력창 (예: "매운거 빼줘") | Mid | MVP에서는 선택적 구현 |

### 4.2 Page: 재료 관리 (Ingredients)

Supabase DB와 직접 연동되는 CRUD 화면입니다.

| 구역 (Zone) | 포함 정보/기능 | 우선순위 | 비고 |
| --- | --- | --- | --- |
| **Header** | "나의 냉장고" 타이틀, **재료 추가(+) 버튼** | **High** | 우측 상단 + 버튼 배치 |
| **Ingredient List** | 재료 카드 리스트 (이름, 수량, 소비기한) | **Critical** | `created_at` 기준 정렬 |
| **Empty State** | "재료가 없습니다. 추가해주세요." 문구 | Mid | 데이터 0건일 때 표시 |

---

## 5. 인터랙션 패턴 (Interaction Patterns)

모바일 네이티브 앱과 유사한 경험을 제공하기 위한 패턴입니다.

### 5.1 재료 추가 (Add)

* **패턴:** **Bottom Sheet (모바일)** 또는 **Center Modal (데스크탑)**
* **이유:** 페이지 이동 없이 현재 맥락을 유지하며 빠르게 입력하기 위함.
* **폼 구성:** 이름(필수), 수량, 단위, 유통기한(선택).

### 5.2 재료 삭제 (Delete)

* **패턴:** **Swipe to Delete** (불가능 시 각 카드 우측 'X' 버튼)
* **피드백:** 삭제 즉시 리스트에서 제거 + 하단 Toast Message ("삭제되었습니다").

### 5.3 로딩 상태 (Loading)

* **레시피 생성 중:** 챗봇 영역에 Skeleton UI 또는 "재료를 분석하여 레시피를 생각 중입니다..." 텍스트 애니메이션.
* **재료 로딩 중:** 리스트 영역에 Spinner.

---

## 6. URL 구조 (URL Structure)

Single Page Application(SPA) 형태이므로 URL은 매우 단순합니다.

| 경로 (Path) | 매핑 페이지 | 설명 |
| --- | --- | --- |
| `/` | **Home** | 앱 진입점, 레시피 추천 화면 |
| `/ingredients` | **Ingredients** | 재료 CRUD 화면 |
| `*` (404) | **Home** | 잘못된 접근 시 홈으로 리다이렉트 |

---

## 7. 컴포넌트 계층 (Component Hierarchy)

프론트엔드 개발 효율성을 위한 컴포넌트 구조 제안입니다.

* **Layouts**
* `MobileLayout` (Bottom Nav 포함)


* **Pages**
* `ChatPage`
* `IngredientPage`


* **Features (Smart Components)**
* `ChatInterface` (메시지 상태 관리, LLM API 호출)
* `IngredientList` (Supabase Realtime 구독, 리스트 렌더링)
* `AddIngredientModal` (폼 제출 핸들링)


* **UI Elements (Dumb Components)**
* `ChatMessageBubble` (AI vs User 스타일 구분)
* `IngredientCard` (재료 정보 표시)
* `FloatingButton` (CTA)



---

## 8. 의도적으로 제외된 요소 (Scope Constraints)

Lite MVP의 빠른 출시를 위해 일반적인 IA 요소 중 다음 항목들을 **의도적으로 배제**했습니다.

1. **회원가입/로그인/프로필:**
* *사유:* 단일 기기/단일 사용자 시나리오 검증이 우선. 인증 구현 비용(Auth Guard, Session 등) 제거.


2. **설정(Settings) 페이지:**
* *사유:* 알림, 테마 변경 등 부가 기능 없음.


3. **상세 페이지(Detail View):**
* *사유:* 재료 정보가 적어(이름, 수량 정도) 리스트 내에서 모든 정보 소화 가능. 클릭하여 들어가는 Depth 제거.


4. **검색/필터:**
* *사유:* 재료가 50개를 넘지 않는다는 가정하에 스크롤로 충분함.



---

## 9. Future Extension Notes (Phase 2 고려사항)

현재 IA를 해치지 않으면서 확장 가능한 방향입니다.

* **다중 사용자 도입 시:** 진입 전 `/login` 페이지만 앞단에 추가. 내부 구조 유지.
* **레시피 저장:** 네비게이션 탭에 `북마크` 탭 추가 (3-Tab 구조).
* **상세 필터:** Ingredient 페이지 헤더 아래에 `Chips` 형태로 카테고리 필터 추가.
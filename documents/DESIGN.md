# Design Guide
## 개인 레시피 아카이브 & 스마트 냉장고 매니저

**버전**: 1.0 (MVP)  
**작성일**: 2025-01-29  
**언어**: 한국어  
**디자인 방향**: Modern SaaS / Minimal / Mobile-First  
**참조**: Card-based, Subtle Depth, Content-First

---

## 목차

1. [디자인 시스템 개요](#1-디자인-시스템-개요)
2. [컬러 팔레트](#2-컬러-팔레트)
3. [타이포그래피 시스템](#3-타이포그래피-시스템)
4. [레이아웃 원칙](#4-레이아웃-원칙)
5. [페이지별 디자인 가이드](#5-페이지별-디자인-가이드)
6. [핵심 UI 컴포넌트](#6-핵심-ui-컴포넌트)
7. [인터랙션 패턴](#7-인터랙션-패턴)
8. [반응형 동작](#8-반응형-동작)
9. [접근성 고려사항](#9-접근성-고려사항)

---

## 1. 디자인 시스템 개요

### 1.1 디자인 철학

**핵심 원칙**:
- **Content-First**: UI는 조용하게, 콘텐츠가 주인공
- **Clarity over Delight**: 명확성 > 화려함
- **Breathing Room**: 여백을 통한 가독성 확보
- **Subtle Depth**: 과하지 않은 깊이감 (soft shadow)
- **Information Density**: 컴팩트하지만 답답하지 않게

**무드 키워드**:
> modern, minimal, calm, efficient, trustworthy

### 1.2 시각적 특징

| 요소 | 스타일 | 설명 |
|------|--------|------|
| 레이아웃 | Card-based Grid | 카드 단위 정보 그룹화 |
| 깊이감 | Subtle Shadows | 약한 그림자로 레이어 구분 |
| 모서리 | Soft Rounded | 부드러운 라운드 (8-12px) |
| 선 | Minimal Borders | 경계는 shadow로, border 최소화 |
| 배경 | Light Neutral | 밝은 회색 계열, 눈의 피로도 낮춤 |
| 강조 | Cool Accent | 파란색/보라색 계열 액센트 |

### 1.3 디자인 토큰 네이밍 규칙

```
{property}-{variant}-{state}

예시:
- bg-primary         → 주요 배경색
- text-secondary     → 보조 텍스트색
- shadow-card        → 카드 그림자
- rounded-card       → 카드 모서리
```

---

## 2. 컬러 팔레트

### 2.1 주요 컬러 (Tailwind-friendly)

#### Primary (Indigo/Violet)

```javascript
// tailwind.config.js
colors: {
  primary: {
    50:  '#f0f4ff',  // 매우 연한 배경
    100: '#e0e7ff',  // 연한 배경
    200: '#c7d2fe',  // Hover 배경
    300: '#a5b4fc',  
    400: '#818cf8',  
    500: '#6366f1',  // 기본 Primary
    600: '#4f46e5',  // 버튼 기본
    700: '#4338ca',  // 버튼 Hover
    800: '#3730a3',  
    900: '#312e81',  
  }
}
```

**사용처**:
- 버튼 (Primary CTA)
- 링크
- 활성 탭
- 중요 아이콘

#### Neutral (Gray)

```javascript
neutral: {
  50:  '#fafafa',  // 페이지 배경
  100: '#f5f5f5',  // 카드 배경
  200: '#e5e5e5',  // 구분선
  300: '#d4d4d4',  
  400: '#a3a3a3',  // Placeholder
  500: '#737373',  // 보조 텍스트
  600: '#525252',  
  700: '#404040',  
  800: '#262626',  // 본문 텍스트
  900: '#171717',  // 제목
}
```

**사용처**:
- 페이지 배경 (50)
- 카드 배경 (100, white)
- 텍스트 (800, 900)
- 보조 텍스트 (500, 600)

#### Semantic Colors

```javascript
success: {
  50:  '#f0fdf4',
  500: '#22c55e',  // 성공 메시지, 체크
  600: '#16a34a',
},
warning: {
  50:  '#fffbeb',
  500: '#f59e0b',  // 유통기한 임박
  600: '#d97706',
},
error: {
  50:  '#fef2f2',
  500: '#ef4444',  // 유통기한 초과, 에러
  600: '#dc2626',
},
info: {
  50:  '#eff6ff',
  500: '#3b82f6',  // 정보 메시지
  600: '#2563eb',
}
```

### 2.2 컬러 사용 가이드

#### 배경 레이어링

```
레벨 0 (페이지 배경)
└─ bg-neutral-50

  레벨 1 (카드/모달)
  └─ bg-white / bg-neutral-100
  
    레벨 2 (카드 내부 섹션)
    └─ bg-neutral-50
```

#### 텍스트 계층

| 계층 | 컬러 | Tailwind | 용도 |
|------|------|----------|------|
| 제목 | neutral-900 | `text-neutral-900` | H1, H2 |
| 본문 | neutral-800 | `text-neutral-800` | 기본 텍스트 |
| 보조 | neutral-600 | `text-neutral-600` | 캡션, 메타 정보 |
| Placeholder | neutral-400 | `text-neutral-400` | 입력 힌트 |
| Disabled | neutral-300 | `text-neutral-300` | 비활성 |

#### 액센트 사용 규칙

**Primary 사용**:
- ✅ 주요 CTA 버튼
- ✅ 활성 탭/네비게이션
- ✅ 링크
- ✅ 중요 아이콘 (별점 등)

**Primary 사용 금지**:
- ❌ 본문 텍스트
- ❌ 배경 전체
- ❌ 장식용 요소

### 2.3 그림자 (Shadows)

```javascript
// tailwind.config.js
boxShadow: {
  'card': '0 1px 3px 0 rgba(0, 0, 0, 0.06), 0 1px 2px 0 rgba(0, 0, 0, 0.04)',
  'card-hover': '0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.04)',
  'card-active': '0 1px 2px 0 rgba(0, 0, 0, 0.04)',
  'modal': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
}
```

**사용 가이드**:
- `shadow-card`: 기본 카드
- `shadow-card-hover`: 호버 시 카드
- `shadow-modal`: 모달, 드롭다운
- `shadow-none`: 페이지 배경에 직접 놓인 요소

---

## 3. 타이포그래피 시스템

### 3.1 폰트 패밀리

```javascript
// tailwind.config.js
fontFamily: {
  sans: [
    'Pretendard Variable',
    '-apple-system',
    'BlinkMacSystemFont',
    'system-ui',
    'Roboto',
    'sans-serif'
  ],
}
```

**한글 폰트**: Pretendard Variable (추천)  
**영문/숫자**: System UI 폴백  
**대안**: Noto Sans KR, Inter

### 3.2 타이포그래피 스케일

| 레벨 | 크기 | 행간 | 굵기 | Tailwind | 용도 |
|------|------|------|------|----------|------|
| H1 | 24px | 32px | 700 | `text-2xl font-bold` | 페이지 제목 |
| H2 | 20px | 28px | 600 | `text-xl font-semibold` | 섹션 제목 |
| H3 | 18px | 26px | 600 | `text-lg font-semibold` | 카드 제목 |
| Body-L | 16px | 24px | 400 | `text-base` | 긴 본문 |
| Body-M | 14px | 20px | 400 | `text-sm` | 기본 본문 |
| Body-S | 12px | 18px | 400 | `text-xs` | 캡션, 메타 |
| Button | 14px | 20px | 500 | `text-sm font-medium` | 버튼 텍스트 |

### 3.3 타이포그래피 사용 예시

```html
<!-- 페이지 제목 -->
<h1 class="text-2xl font-bold text-neutral-900">
  재료 관리
</h1>

<!-- 섹션 제목 -->
<h2 class="text-xl font-semibold text-neutral-900 mb-4">
  유통기한 임박
</h2>

<!-- 카드 제목 -->
<h3 class="text-lg font-semibold text-neutral-800">
  김치볶음밥
</h3>

<!-- 본문 -->
<p class="text-sm text-neutral-800">
  간단하고 맛있었음!
</p>

<!-- 메타 정보 -->
<span class="text-xs text-neutral-600">
  2025-01-15
</span>
```

### 3.4 텍스트 간격

```javascript
// tailwind.config.js
letterSpacing: {
  tighter: '-0.02em',
  tight: '-0.01em',
  normal: '0',
  wide: '0.01em',
}
```

**적용**:
- 제목: `tracking-tight` (-0.01em)
- 본문: `tracking-normal`
- 버튼/라벨: `tracking-wide` (0.01em)

---

## 4. 레이아웃 원칙

### 4.1 그리드 시스템

**컬럼 수**:
- Mobile: 4 columns
- Tablet: 8 columns
- Desktop: 12 columns

**거터 (Gutter)**:
- Mobile: 16px
- Tablet: 24px
- Desktop: 32px

**마진 (Page Margin)**:
- Mobile: 16px
- Tablet: 32px
- Desktop: 48px

```html
<!-- Container -->
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <!-- Content -->
</div>
```

### 4.2 간격 스케일 (8pt Grid)

```javascript
// 기본 단위: 4px (Tailwind의 1 = 0.25rem = 4px)
spacing: {
  0: '0',
  1: '4px',   // 0.25rem
  2: '8px',   // 0.5rem
  3: '12px',  // 0.75rem
  4: '16px',  // 1rem
  5: '20px',  // 1.25rem
  6: '24px',  // 1.5rem
  8: '32px',  // 2rem
  10: '40px', // 2.5rem
  12: '48px', // 3rem
  16: '64px', // 4rem
}
```

**사용 가이드**:
- 작은 간격: `gap-2` (8px) - 아이콘-텍스트
- 중간 간격: `gap-4` (16px) - 카드 내부 요소
- 큰 간격: `gap-6` (24px) - 섹션 간
- 페이지 패딩: `p-4` (16px) - 모바일

### 4.3 카드 기반 레이아웃

**카드 구조**:
```
┌────────────────────────────────┐
│  Card                          │
│  ┌──────────────────────────┐  │
│  │  Header (optional)       │  │ ← p-4
│  ├──────────────────────────┤  │
│  │  Body                    │  │ ← p-4
│  │  - Content               │  │
│  │  - Content               │  │
│  ├──────────────────────────┤  │
│  │  Footer (optional)       │  │ ← p-4
│  └──────────────────────────┘  │
└────────────────────────────────┘
```

**카드 스타일**:
```html
<div class="bg-white rounded-lg shadow-card p-4">
  <!-- Content -->
</div>
```

### 4.4 모서리 반경 (Border Radius)

```javascript
borderRadius: {
  'none': '0',
  'sm': '4px',
  'DEFAULT': '8px',
  'lg': '12px',
  'xl': '16px',
  'full': '9999px',
}
```

**사용 규칙**:
- 버튼: `rounded-lg` (12px)
- 카드: `rounded-lg` (12px)
- 입력 필드: `rounded` (8px)
- 배지: `rounded-full` (pill)
- 이미지: `rounded-lg` (12px)

### 4.5 Z-Index 레이어

```javascript
zIndex: {
  0: '0',
  10: '10',      // 카드 hover
  20: '20',      // Sticky header
  30: '30',      // Dropdown
  40: '40',      // Modal backdrop
  50: '50',      // Modal content
  60: '60',      // Toast
}
```

---

## 5. 페이지별 디자인 가이드

### 5.1 홈 (AI 챗봇) 페이지

#### 레이아웃 구조

```
┌─────────────────────────────────────┐
│  Header                             │ ← sticky, bg-white, shadow-sm
├─────────────────────────────────────┤
│                                     │
│  Chat Window (70vh)                 │
│  ┌───────────────────────────────┐  │
│  │ Bot Message (left-align)      │  │
│  │ User Message (right-align)    │  │
│  │ Recipe Card (inline)          │  │
│  └───────────────────────────────┘  │
│                                     │
├─────────────────────────────────────┤
│  Quick Action Chips                 │ ← bg-neutral-50, p-3
├─────────────────────────────────────┤
│  Input Area                         │
│  [Message Input] [Send Button]     │ ← sticky bottom, bg-white
├─────────────────────────────────────┤
│  Bottom Tab Navigation              │ ← sticky, bg-white, shadow-card
└─────────────────────────────────────┘
```

#### 챗봇 메시지 스타일

**사용자 메시지**:
```html
<div class="flex justify-end mb-4">
  <div class="bg-primary-600 text-white rounded-lg rounded-br-sm px-4 py-2 max-w-[80%]">
    <p class="text-sm">오늘 뭐 해먹을까?</p>
  </div>
</div>
```

**봇 메시지**:
```html
<div class="flex justify-start mb-4">
  <div class="bg-neutral-100 text-neutral-800 rounded-lg rounded-bl-sm px-4 py-2 max-w-[80%]">
    <p class="text-sm">보유 재료로 만들 수 있는 레시피를 추천드릴게요!</p>
  </div>
</div>
```

#### 레시피 카드 (챗봇 내 인라인)

```html
<div class="bg-white rounded-lg shadow-card p-4 mb-3 border border-neutral-200">
  <!-- 이미지 (선택) -->
  <img 
    src="https://picsum.photos/seed/recipe1/400/200" 
    alt="김치볶음밥"
    class="w-full h-32 object-cover rounded-lg mb-3"
  />
  
  <!-- 레시피명 -->
  <h3 class="text-base font-semibold text-neutral-900 mb-2">
    김치볶음밥
  </h3>
  
  <!-- 메타 정보 -->
  <div class="flex items-center gap-3 text-xs text-neutral-600 mb-3">
    <span class="flex items-center gap-1">
      <svg class="w-4 h-4"><!-- clock icon --></svg>
      20분
    </span>
    <span class="flex items-center gap-1">
      <svg class="w-4 h-4"><!-- star icon --></svg>
      쉬움
    </span>
  </div>
  
  <!-- 재료 (간략) -->
  <div class="mb-3">
    <p class="text-xs text-neutral-600 mb-1">필요한 재료:</p>
    <div class="flex flex-wrap gap-1">
      <span class="inline-flex items-center gap-1 px-2 py-1 bg-success-50 text-success-700 rounded-full text-xs">
        ✓ 밥
      </span>
      <span class="inline-flex items-center gap-1 px-2 py-1 bg-error-50 text-error-700 rounded-full text-xs">
        ✗ 김치
      </span>
    </div>
  </div>
  
  <!-- 액션 -->
  <button class="w-full bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors">
    자세히 보기
  </button>
</div>
```

#### 빠른 실행 버튼

```html
<div class="flex gap-2 overflow-x-auto pb-2">
  <button class="flex-shrink-0 px-4 py-2 bg-white border border-neutral-200 text-neutral-700 text-sm font-medium rounded-full hover:bg-neutral-50 transition-colors">
    🍳 오늘 레시피 추천
  </button>
  <button class="flex-shrink-0 px-4 py-2 bg-white border border-neutral-200 text-neutral-700 text-sm font-medium rounded-full hover:bg-neutral-50 transition-colors">
    📋 재료 목록
  </button>
</div>
```

#### 입력창

```html
<div class="flex items-end gap-2 p-4 bg-white border-t border-neutral-200">
  <textarea 
    placeholder="메시지를 입력하세요..."
    rows="1"
    class="flex-1 resize-none bg-neutral-50 border border-neutral-200 rounded-lg px-4 py-2 text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
  ></textarea>
  
  <button class="flex-shrink-0 w-10 h-10 bg-primary-600 hover:bg-primary-700 text-white rounded-lg flex items-center justify-center transition-colors">
    <svg class="w-5 h-5"><!-- send icon --></svg>
  </button>
</div>
```

---

### 5.2 재료 관리 페이지

#### 레이아웃 구조

```
┌─────────────────────────────────────┐
│  Header                             │
│  [Title]              [+ 재료 추가] │ ← bg-white, sticky
├─────────────────────────────────────┤
│  Search Bar                         │ ← bg-neutral-50, p-4
├─────────────────────────────────────┤
│                                     │
│  Ingredient Grid                    │
│  ┌──────────┐  ┌──────────┐        │
│  │ 계란 카드 │  │ 우유 카드 │        │
│  └──────────┘  └──────────┘        │
│                                     │
│  (2 columns on mobile)              │
│                                     │
├─────────────────────────────────────┤
│  Bottom Tab Navigation              │
└─────────────────────────────────────┘
```

#### 재료 카드

```html
<div class="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer">
  <!-- 상단: 이름 + 유통기한 배지 -->
  <div class="flex items-start justify-between mb-3">
    <h3 class="text-base font-semibold text-neutral-900">
      계란
    </h3>
    <span class="inline-flex items-center px-2 py-1 bg-warning-50 text-warning-700 text-xs font-medium rounded-full">
      D-3
    </span>
  </div>
  
  <!-- 중간: 수량 -->
  <div class="mb-3">
    <p class="text-2xl font-bold text-neutral-900">
      6<span class="text-sm font-normal text-neutral-600 ml-1">개</span>
    </p>
  </div>
  
  <!-- 하단: 수량 조절 -->
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-2">
      <button class="w-8 h-8 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded-lg flex items-center justify-center transition-colors">
        <svg class="w-4 h-4"><!-- minus icon --></svg>
      </button>
      <button class="w-8 h-8 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded-lg flex items-center justify-center transition-colors">
        <svg class="w-4 h-4"><!-- plus icon --></svg>
      </button>
    </div>
    
    <span class="text-xs text-neutral-500">
      냉장
    </span>
  </div>
</div>
```

#### 검색바

```html
<div class="bg-neutral-50 p-4">
  <div class="relative">
    <input 
      type="text"
      placeholder="재료 검색..."
      class="w-full pl-10 pr-4 py-2 bg-white border border-neutral-200 rounded-lg text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
    />
    <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400">
      <!-- search icon -->
    </svg>
  </div>
</div>
```

#### 빈 상태 (Empty State)

```html
<div class="flex flex-col items-center justify-center py-16 px-4">
  <svg class="w-24 h-24 text-neutral-300 mb-4">
    <!-- empty box icon -->
  </svg>
  <p class="text-neutral-600 text-sm mb-4">
    재료를 추가해보세요!
  </p>
  <button class="bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors">
    + 재료 추가
  </button>
</div>
```

---

### 5.3 레시피 북 페이지

#### 레이아웃 구조

```
┌─────────────────────────────────────┐
│  Header                             │
│  [Title]              [정렬 ▼]      │ ← bg-white, sticky
├─────────────────────────────────────┤
│                                     │
│  Recipe List (vertical)             │
│  ┌───────────────────────────────┐  │
│  │ Recipe Card 1                 │  │
│  └───────────────────────────────┘  │
│  ┌───────────────────────────────┐  │
│  │ Recipe Card 2                 │  │
│  └───────────────────────────────┘  │
│                                     │
├─────────────────────────────────────┤
│  Bottom Tab Navigation              │
└─────────────────────────────────────┘
```

#### 레시피 카드 (리스트 형)

```html
<div class="bg-white rounded-lg shadow-card hover:shadow-card-hover transition-shadow cursor-pointer mb-4">
  <div class="flex gap-4 p-4">
    <!-- 썸네일 -->
    <img 
      src="https://picsum.photos/seed/recipe2/120/120" 
      alt="김치볶음밥"
      class="w-20 h-20 rounded-lg object-cover flex-shrink-0"
    />
    
    <!-- 콘텐츠 -->
    <div class="flex-1 min-w-0">
      <!-- 제목 -->
      <h3 class="text-base font-semibold text-neutral-900 mb-1 truncate">
        김치볶음밥
      </h3>
      
      <!-- 별점 -->
      <div class="flex items-center gap-1 mb-2">
        <div class="flex">
          <svg class="w-4 h-4 text-warning-500 fill-current"><!-- star --></svg>
          <svg class="w-4 h-4 text-warning-500 fill-current"><!-- star --></svg>
          <svg class="w-4 h-4 text-warning-500 fill-current"><!-- star --></svg>
          <svg class="w-4 h-4 text-warning-500 fill-current"><!-- star --></svg>
          <svg class="w-4 h-4 text-neutral-300 fill-current"><!-- star --></svg>
        </div>
        <span class="text-xs text-neutral-600">4.0</span>
      </div>
      
      <!-- 메타 -->
      <div class="flex items-center gap-3 text-xs text-neutral-500">
        <span>2025-01-15</span>
        <span>25분</span>
      </div>
    </div>
  </div>
</div>
```

#### 정렬 드롭다운

```html
<div class="relative">
  <button class="flex items-center gap-2 px-3 py-2 bg-white border border-neutral-200 rounded-lg text-sm text-neutral-700 hover:bg-neutral-50 transition-colors">
    최신순
    <svg class="w-4 h-4"><!-- chevron down --></svg>
  </button>
  
  <!-- Dropdown (hidden by default) -->
  <div class="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-modal border border-neutral-200 z-30">
    <button class="w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 first:rounded-t-lg last:rounded-b-lg">
      최신순
    </button>
    <button class="w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 first:rounded-t-lg last:rounded-b-lg">
      평점순
    </button>
  </div>
</div>
```

---

### 5.4 레시피 상세 페이지

#### 레이아웃 구조

```
┌─────────────────────────────────────┐
│  [← 뒤로]                           │ ← bg-white, sticky
├─────────────────────────────────────┤
│  Hero Image (full-width)            │
├─────────────────────────────────────┤
│  Recipe Info Card                   │
│  - Title                            │
│  - Rating                           │
│  - Meta (time, difficulty)          │
├─────────────────────────────────────┤
│  Ingredients Section                │
│  [Checkable list]                   │
├─────────────────────────────────────┤
│  Cooking Method Section             │
│  [Numbered steps]                   │
├─────────────────────────────────────┤
│  Notes Section                      │
│  [User's personal note]             │
├─────────────────────────────────────┤
│  Actions                            │
│  [다시 만들기] [평가 수정]          │
└─────────────────────────────────────┘
```

#### 히어로 이미지

```html
<div class="w-full h-64 bg-neutral-100">
  <img 
    src="https://picsum.photos/seed/recipe3/800/400" 
    alt="김치볶음밥"
    class="w-full h-full object-cover"
  />
</div>
```

#### 정보 섹션

```html
<div class="bg-white p-6">
  <!-- 제목 -->
  <h1 class="text-2xl font-bold text-neutral-900 mb-3">
    김치볶음밥
  </h1>
  
  <!-- 별점 -->
  <div class="flex items-center gap-2 mb-4">
    <div class="flex">
      <!-- stars -->
    </div>
    <span class="text-sm text-neutral-600">4.0</span>
  </div>
  
  <!-- 메타 정보 -->
  <div class="grid grid-cols-2 gap-4">
    <div class="flex items-center gap-2">
      <svg class="w-5 h-5 text-neutral-400"><!-- clock --></svg>
      <div>
        <p class="text-xs text-neutral-500">조리시간</p>
        <p class="text-sm font-medium text-neutral-800">25분</p>
      </div>
    </div>
    <div class="flex items-center gap-2">
      <svg class="w-5 h-5 text-neutral-400"><!-- difficulty --></svg>
      <div>
        <p class="text-xs text-neutral-500">난이도</p>
        <p class="text-sm font-medium text-neutral-800">쉬움</p>
      </div>
    </div>
  </div>
</div>
```

#### 재료 섹션

```html
<div class="bg-white p-6 border-t border-neutral-100">
  <h2 class="text-lg font-semibold text-neutral-900 mb-4">
    재료
  </h2>
  
  <ul class="space-y-2">
    <li class="flex items-center gap-3">
      <input type="checkbox" class="w-4 h-4 text-primary-600 rounded border-neutral-300 focus:ring-primary-500" />
      <span class="text-sm text-neutral-800">밥 1공기</span>
    </li>
    <li class="flex items-center gap-3">
      <input type="checkbox" class="w-4 h-4 text-primary-600 rounded border-neutral-300 focus:ring-primary-500" />
      <span class="text-sm text-neutral-800">김치 100g</span>
    </li>
  </ul>
</div>
```

#### 조리 방법 섹션

```html
<div class="bg-white p-6 border-t border-neutral-100">
  <h2 class="text-lg font-semibold text-neutral-900 mb-4">
    조리 방법
  </h2>
  
  <ol class="space-y-4">
    <li class="flex gap-3">
      <span class="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-xs font-semibold">
        1
      </span>
      <p class="text-sm text-neutral-800 pt-0.5">
        팬에 기름을 두르고 중불로 예열합니다.
      </p>
    </li>
    <li class="flex gap-3">
      <span class="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-xs font-semibold">
        2
      </span>
      <p class="text-sm text-neutral-800 pt-0.5">
        김치를 잘게 썰어 팬에 넣고 볶습니다.
      </p>
    </li>
  </ol>
</div>
```

---

### 5.5 공통 헤더

```html
<!-- Sticky Header -->
<header class="sticky top-0 z-20 bg-white border-b border-neutral-200">
  <div class="flex items-center justify-between px-4 py-3">
    <!-- Left: Logo or Back -->
    <div class="flex items-center gap-3">
      <h1 class="text-lg font-bold text-neutral-900">
        레시피 매니저
      </h1>
    </div>
    
    <!-- Right: Settings -->
    <button class="w-10 h-10 flex items-center justify-center text-neutral-600 hover:bg-neutral-100 rounded-lg transition-colors">
      <svg class="w-5 h-5"><!-- settings icon --></svg>
    </button>
  </div>
</header>
```

### 5.6 하단 탭 네비게이션

```html
<nav class="sticky bottom-0 z-20 bg-white border-t border-neutral-200 shadow-card">
  <div class="flex">
    <!-- Tab 1: Home -->
    <a href="/" class="flex-1 flex flex-col items-center py-3 text-primary-600 border-t-2 border-primary-600">
      <svg class="w-6 h-6 mb-1 fill-current"><!-- home icon --></svg>
      <span class="text-xs font-medium">홈</span>
    </a>
    
    <!-- Tab 2: Ingredients -->
    <a href="/ingredients" class="flex-1 flex flex-col items-center py-3 text-neutral-500 border-t-2 border-transparent">
      <svg class="w-6 h-6 mb-1"><!-- ingredients icon --></svg>
      <span class="text-xs font-medium">재료</span>
    </a>
    
    <!-- Tab 3: Recipes -->
    <a href="/recipes" class="flex-1 flex flex-col items-center py-3 text-neutral-500 border-t-2 border-transparent">
      <svg class="w-6 h-6 mb-1"><!-- recipes icon --></svg>
      <span class="text-xs font-medium">레시피</span>
    </a>
  </div>
</nav>
```

---

## 6. 핵심 UI 컴포넌트

### 6.1 버튼 (Buttons)

#### Primary Button

```html
<button class="bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white font-medium py-2 px-4 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed">
  저장하기
</button>
```

**사이즈 변형**:
- Large: `py-3 px-6 text-base`
- Medium: `py-2 px-4 text-sm` (기본)
- Small: `py-1.5 px-3 text-xs`

#### Secondary Button

```html
<button class="bg-white hover:bg-neutral-50 active:bg-neutral-100 text-neutral-700 border border-neutral-300 font-medium py-2 px-4 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
  취소
</button>
```

#### Ghost Button

```html
<button class="bg-transparent hover:bg-neutral-100 active:bg-neutral-200 text-neutral-700 font-medium py-2 px-4 rounded-lg transition-colors">
  건너뛰기
</button>
```

#### Icon Button

```html
<button class="w-10 h-10 flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded-lg transition-colors">
  <svg class="w-5 h-5"><!-- icon --></svg>
</button>
```

### 6.2 입력 필드 (Input Fields)

#### Text Input

```html
<div class="space-y-1">
  <label class="block text-sm font-medium text-neutral-700">
    재료명
  </label>
  <input 
    type="text"
    placeholder="예: 계란"
    class="w-full px-4 py-2 bg-white border border-neutral-300 rounded-lg text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:bg-neutral-100 disabled:cursor-not-allowed"
  />
  <p class="text-xs text-neutral-500">
    재료 이름을 입력하세요
  </p>
</div>
```

#### Number Input

```html
<div class="space-y-1">
  <label class="block text-sm font-medium text-neutral-700">
    수량
  </label>
  <input 
    type="number"
    placeholder="0"
    min="0"
    step="0.01"
    class="w-full px-4 py-2 bg-white border border-neutral-300 rounded-lg text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
  />
</div>
```

#### Select / Dropdown

```html
<div class="space-y-1">
  <label class="block text-sm font-medium text-neutral-700">
    단위
  </label>
  <select class="w-full px-4 py-2 bg-white border border-neutral-300 rounded-lg text-sm text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none">
    <option>개</option>
    <option>g</option>
    <option>ml</option>
  </select>
</div>
```

#### Textarea

```html
<div class="space-y-1">
  <label class="block text-sm font-medium text-neutral-700">
    메모
  </label>
  <textarea 
    rows="4"
    placeholder="메모를 입력하세요..."
    class="w-full px-4 py-2 bg-white border border-neutral-300 rounded-lg text-sm text-neutral-800 placeholder-neutral-400 resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
  ></textarea>
</div>
```

#### Date Picker

```html
<div class="space-y-1">
  <label class="block text-sm font-medium text-neutral-700">
    유통기한
  </label>
  <input 
    type="date"
    class="w-full px-4 py-2 bg-white border border-neutral-300 rounded-lg text-sm text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
  />
</div>
```

### 6.3 카드 (Cards)

#### 기본 카드

```html
<div class="bg-white rounded-lg shadow-card p-4">
  <h3 class="text-base font-semibold text-neutral-900 mb-2">
    카드 제목
  </h3>
  <p class="text-sm text-neutral-600">
    카드 내용
  </p>
</div>
```

#### 클릭 가능한 카드

```html
<div class="bg-white rounded-lg shadow-card hover:shadow-card-hover active:shadow-card-active p-4 cursor-pointer transition-shadow">
  <h3 class="text-base font-semibold text-neutral-900 mb-2">
    클릭 가능한 카드
  </h3>
  <p class="text-sm text-neutral-600">
    클릭 시 이동
  </p>
</div>
```

#### 카드 with 헤더

```html
<div class="bg-white rounded-lg shadow-card overflow-hidden">
  <div class="px-4 py-3 bg-neutral-50 border-b border-neutral-200">
    <h3 class="text-sm font-semibold text-neutral-900">
      카드 헤더
    </h3>
  </div>
  <div class="p-4">
    <p class="text-sm text-neutral-600">
      카드 본문
    </p>
  </div>
</div>
```

### 6.4 배지 (Badges)

#### 기본 배지

```html
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-800">
  기본
</span>
```

#### Semantic 배지

```html
<!-- Success -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-success-50 text-success-700">
  ✓ 보유
</span>

<!-- Warning -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-warning-50 text-warning-700">
  D-3
</span>

<!-- Error -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-error-50 text-error-700">
  만료
</span>

<!-- Info -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-info-50 text-info-700">
  새 레시피
</span>
```

#### 점 배지 (Dot Badge)

```html
<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-800">
  <span class="w-1.5 h-1.5 bg-success-500 rounded-full"></span>
  활성
</span>
```

### 6.5 별점 (Rating)

#### 읽기 전용 별점

```html
<div class="flex items-center gap-1">
  <!-- Stars -->
  <div class="flex">
    <svg class="w-5 h-5 text-warning-500 fill-current">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
    <svg class="w-5 h-5 text-warning-500 fill-current"><!-- star --></svg>
    <svg class="w-5 h-5 text-warning-500 fill-current"><!-- star --></svg>
    <svg class="w-5 h-5 text-warning-500 fill-current"><!-- star --></svg>
    <svg class="w-5 h-5 text-neutral-300 fill-current"><!-- star --></svg>
  </div>
  <span class="text-sm text-neutral-600">4.0</span>
</div>
```

#### 인터랙티브 별점 (평가용)

```html
<div class="flex items-center gap-2">
  <button class="w-8 h-8 text-warning-500 hover:scale-110 transition-transform">
    <svg class="w-full h-full fill-current"><!-- star --></svg>
  </button>
  <button class="w-8 h-8 text-warning-500 hover:scale-110 transition-transform">
    <svg class="w-full h-full fill-current"><!-- star --></svg>
  </button>
  <button class="w-8 h-8 text-neutral-300 hover:text-warning-500 hover:scale-110 transition-all">
    <svg class="w-full h-full fill-current"><!-- star --></svg>
  </button>
</div>
```

### 6.6 모달 (Modal)

```html
<!-- Backdrop -->
<div class="fixed inset-0 bg-black/50 z-40"></div>

<!-- Modal -->
<div class="fixed inset-0 z-50 flex items-center justify-center p-4">
  <div class="bg-white rounded-lg shadow-modal max-w-md w-full max-h-[90vh] overflow-y-auto">
    <!-- Header -->
    <div class="flex items-center justify-between p-4 border-b border-neutral-200">
      <h2 class="text-lg font-semibold text-neutral-900">
        재료 추가
      </h2>
      <button class="w-8 h-8 flex items-center justify-center text-neutral-500 hover:bg-neutral-100 rounded-lg transition-colors">
        <svg class="w-5 h-5"><!-- close icon --></svg>
      </button>
    </div>
    
    <!-- Body -->
    <div class="p-4">
      <!-- Form content -->
    </div>
    
    <!-- Footer -->
    <div class="flex gap-3 p-4 border-t border-neutral-200">
      <button class="flex-1 bg-white hover:bg-neutral-50 text-neutral-700 border border-neutral-300 font-medium py-2 px-4 rounded-lg transition-colors">
        취소
      </button>
      <button class="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
        저장
      </button>
    </div>
  </div>
</div>
```

### 6.7 토스트 알림 (Toast)

```html
<!-- Toast Container (fixed bottom) -->
<div class="fixed bottom-20 left-1/2 -translate-x-1/2 z-60 px-4 w-full max-w-md">
  <!-- Success Toast -->
  <div class="bg-neutral-900 text-white rounded-lg shadow-lg p-4 flex items-center gap-3 animate-slide-up">
    <svg class="w-5 h-5 text-success-400 flex-shrink-0"><!-- check icon --></svg>
    <p class="text-sm flex-1">재료가 추가되었습니다</p>
  </div>
</div>
```

**애니메이션** (tailwind.config.js):
```javascript
keyframes: {
  'slide-up': {
    '0%': { transform: 'translateY(100%)', opacity: '0' },
    '100%': { transform: 'translateY(0)', opacity: '1' },
  }
},
animation: {
  'slide-up': 'slide-up 0.3s ease-out',
}
```

### 6.8 로딩 스피너

```html
<!-- Inline Spinner -->
<svg class="animate-spin h-5 w-5 text-primary-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
</svg>

<!-- Full Page Spinner -->
<div class="fixed inset-0 bg-white/80 z-50 flex items-center justify-center">
  <svg class="animate-spin h-12 w-12 text-primary-600"><!-- spinner --></svg>
</div>
```

---

## 7. 인터랙션 패턴

### 7.1 호버 상태 (Hover States)

**카드**:
- 기본: `shadow-card`
- 호버: `shadow-card-hover`
- 전환: `transition-shadow`

**버튼**:
- Primary: `bg-primary-600 hover:bg-primary-700`
- Secondary: `bg-white hover:bg-neutral-50`
- Ghost: `hover:bg-neutral-100`

**링크**:
- 기본: `text-primary-600`
- 호버: `hover:underline`

### 7.2 활성 상태 (Active States)

**버튼**:
```html
<button class="bg-primary-600 hover:bg-primary-700 active:bg-primary-800">
```

**카드**:
```html
<div class="shadow-card hover:shadow-card-hover active:shadow-card-active">
```

### 7.3 포커스 상태 (Focus States)

**모든 인터랙티브 요소**:
```html
focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
```

**입력 필드**:
```html
focus:ring-2 focus:ring-primary-500 focus:border-transparent
```

### 7.4 비활성 상태 (Disabled States)

**버튼**:
```html
<button class="disabled:opacity-50 disabled:cursor-not-allowed" disabled>
```

**입력 필드**:
```html
<input class="disabled:bg-neutral-100 disabled:cursor-not-allowed" disabled>
```

### 7.5 로딩 상태 (Loading States)

**버튼**:
```html
<button class="relative" disabled>
  <span class="invisible">저장하기</span>
  <svg class="absolute inset-0 m-auto animate-spin h-5 w-5"><!-- spinner --></svg>
</button>
```

### 7.6 애니메이션 지침

**원칙**:
- ✅ 미묘하고 빠르게 (200-300ms)
- ✅ 기능적 애니메이션만 (로딩, 전환)
- ❌ 장식적 애니메이션 지양
- ❌ 느린 애니메이션 (500ms+) 금지

**허용되는 애니메이션**:
- Fade in/out: 모달, 토스트
- Slide: 드롭다운, 모바일 메뉴
- Spin: 로딩 스피너
- Scale: 버튼 클릭 피드백 (subtle)

**금지 애니메이션**:
- Bounce, wiggle 등 과도한 효과
- 자동 재생 애니메이션
- 사용자 액션 없는 움직임

### 7.7 제스처 (모바일)

**스와이프**:
- 좌→우: 뒤로 가기
- 우→좌: 삭제 (재료 카드)

**탭**:
- 단일 탭: 선택/활성화
- 길게 누르기: 컨텍스트 메뉴 (선택 사항)

---

## 8. 반응형 동작

### 8.1 브레이크포인트

```javascript
// tailwind.config.js
screens: {
  'sm': '640px',   // Small devices
  'md': '768px',   // Tablets
  'lg': '1024px',  // Desktops
  'xl': '1440px',  // Wide screens
}
```

### 8.2 페이지별 반응형 전략

#### 홈 (챗봇)

| 요소 | Mobile | Desktop |
|------|--------|---------|
| 대화창 | 전체 너비 | 최대 800px 중앙 정렬 |
| 입력창 | 하단 고정 | 하단 고정 (중앙) |
| 빠른 버튼 | 스크롤 | 전체 표시 |

```html
<div class="max-w-3xl mx-auto">
  <!-- Chat content -->
</div>
```

#### 재료 관리

| 요소 | Mobile (<768px) | Tablet (768px+) | Desktop (1024px+) |
|------|-----------------|-----------------|-------------------|
| 그리드 | 2 columns | 3 columns | 4 columns |
| 카드 크기 | 작음 | 중간 | 중간 |

```html
<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
  <!-- Ingredient cards -->
</div>
```

#### 레시피 북

| 요소 | Mobile | Desktop |
|------|--------|---------|
| 레이아웃 | 리스트 (세로) | 리스트 또는 그리드 |
| 썸네일 | 80x80 | 120x120 |

```html
<div class="space-y-4 lg:grid lg:grid-cols-2 lg:gap-6 lg:space-y-0">
  <!-- Recipe cards -->
</div>
```

### 8.3 네비게이션 반응형

**Mobile (<768px)**:
- 하단 탭 바

**Desktop (768px+)**:
- 좌측 사이드바 (선택 사항)
- 또는 하단 탭 유지

```html
<!-- Mobile: Bottom Tab -->
<nav class="md:hidden fixed bottom-0 ...">
  <!-- Tabs -->
</nav>

<!-- Desktop: Sidebar (optional) -->
<aside class="hidden md:block fixed left-0 top-0 ...">
  <!-- Nav items -->
</aside>
```

### 8.4 타이포그래피 반응형

```html
<!-- 제목 -->
<h1 class="text-xl md:text-2xl lg:text-3xl font-bold">

<!-- 본문 -->
<p class="text-sm md:text-base">
```

### 8.5 간격 반응형

```html
<!-- Padding -->
<div class="p-4 md:p-6 lg:p-8">

<!-- Gap -->
<div class="gap-4 md:gap-6 lg:gap-8">
```

### 8.6 모달 반응형

**Mobile**: 전체 화면
**Desktop**: 중앙 정렬 (최대 너비)

```html
<!-- Mobile: Full screen -->
<div class="fixed inset-0 md:inset-auto md:relative md:max-w-md md:mx-auto md:my-8">
  <!-- Modal content -->
</div>
```

---

## 9. 접근성 고려사항 (WCAG 2.2)

### 9.1 색상 대비 (Color Contrast)

**WCAG AA 준수** (4.5:1 이상):

| 요소 | 전경색 | 배경색 | 대비 |
|------|--------|--------|------|
| 본문 텍스트 | neutral-800 | white | 12:1 ✅ |
| 보조 텍스트 | neutral-600 | white | 7:1 ✅ |
| Primary 버튼 | white | primary-600 | 4.5:1 ✅ |
| 링크 | primary-600 | white | 4.5:1 ✅ |

**유통기한 경고**:
- 색상만으로 구분하지 않음
- 아이콘 + 텍스트 함께 사용
- 예: `⚠️ D-3` (아이콘 + 텍스트)

### 9.2 키보드 네비게이션

**Tab 순서**:
1. 주요 콘텐츠
2. 버튼/링크
3. 폼 입력
4. 네비게이션

**포커스 표시**:
```html
focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
```

**모달 포커스 트랩**:
- 모달 열릴 때 첫 번째 요소에 포커스
- Tab 순환 (모달 내부만)
- ESC로 닫기

### 9.3 ARIA 레이블

**버튼**:
```html
<button aria-label="재료 추가">
  <svg><!-- plus icon --></svg>
</button>
```

**링크**:
```html
<a href="/recipe/1" aria-label="김치볶음밥 레시피 보기">
  <img src="..." alt="김치볶음밥" />
</a>
```

**상태 변경**:
```html
<div role="alert" aria-live="polite">
  재료가 추가되었습니다
</div>
```

### 9.4 시맨틱 HTML

```html
<!-- Good -->
<nav>
  <ul>
    <li><a href="/">홈</a></li>
  </ul>
</nav>

<main>
  <h1>재료 관리</h1>
  <section>
    <!-- Content -->
  </section>
</main>

<!-- Bad -->
<div class="nav">
  <div><span onclick="...">홈</span></div>
</div>
```

### 9.5 이미지 대체 텍스트

```html
<!-- 콘텐츠 이미지 -->
<img src="recipe.jpg" alt="김치볶음밥 완성 사진" />

<!-- 장식 이미지 -->
<img src="pattern.svg" alt="" />

<!-- 아이콘 -->
<svg aria-hidden="true" focusable="false">
  <!-- icon -->
</svg>
```

### 9.6 터치 타겟 크기

**최소 크기**: 44x44px (iOS), 48x48px (Android)

```html
<!-- 버튼 -->
<button class="min-h-[44px] min-w-[44px]">

<!-- 링크 -->
<a class="inline-block min-h-[44px] py-2">
```

### 9.7 폼 라벨 및 에러

```html
<div>
  <label for="ingredient-name" class="block text-sm font-medium text-neutral-700">
    재료명
    <span class="text-error-600">*</span>
  </label>
  
  <input 
    id="ingredient-name"
    type="text"
    aria-required="true"
    aria-invalid="true"
    aria-describedby="ingredient-name-error"
  />
  
  <p id="ingredient-name-error" class="text-xs text-error-600 mt-1" role="alert">
    재료명을 입력하세요
  </p>
</div>
```

### 9.8 스크린 리더 전용 텍스트

```html
<span class="sr-only">
  새 창에서 열립니다
</span>
```

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

---

## 10. 부록

### 10.1 Tailwind Config 전체

```javascript
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
        success: {
          50: '#f0fdf4',
          500: '#22c55e',
          600: '#16a34a',
        },
        warning: {
          50: '#fffbeb',
          500: '#f59e0b',
          600: '#d97706',
        },
        error: {
          50: '#fef2f2',
          500: '#ef4444',
          600: '#dc2626',
        },
        info: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
        },
      },
      fontFamily: {
        sans: ['Pretendard Variable', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.06), 0 1px 2px 0 rgba(0, 0, 0, 0.04)',
        'card-hover': '0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.04)',
        'card-active': '0 1px 2px 0 rgba(0, 0, 0, 0.04)',
        'modal': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      keyframes: {
        'slide-up': {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        'slide-up': 'slide-up 0.3s ease-out',
      },
    },
  },
  plugins: [],
}
```

### 10.2 컴포넌트 체크리스트

개발 시 각 컴포넌트가 다음을 만족하는지 확인:

- [ ] 모바일 우선 반응형
- [ ] 키보드 접근 가능
- [ ] 포커스 상태 명확
- [ ] ARIA 레이블 (필요 시)
- [ ] 색상 대비 4.5:1 이상
- [ ] 터치 타겟 44x44px 이상
- [ ] 로딩/에러 상태 처리
- [ ] 일관된 간격 (8pt grid)
- [ ] 적절한 그림자 사용
- [ ] 애니메이션 200-300ms

### 10.3 디자인 토큰 요약

```javascript
// Design Tokens
const tokens = {
  // Spacing
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  
  // Border Radius
  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    full: '9999px',
  },
  
  // Typography
  fontSize: {
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '18px',
    xl: '20px',
    '2xl': '24px',
  },
  
  // Shadows
  shadow: {
    card: '0 1px 3px rgba(0,0,0,0.06)',
    hover: '0 4px 6px rgba(0,0,0,0.08)',
    modal: '0 20px 25px rgba(0,0,0,0.1)',
  },
};
```

---

## 결론

이 디자인 가이드는 **모던 SaaS 스타일**의 미니멀하고 깔끔한 UI를 제공합니다.

**핵심 원칙**:
- ✅ Content-First: 콘텐츠가 주인공
- ✅ Card-Based: 정보 단위별 카드 구성
- ✅ Subtle Depth: 약한 그림자로 깊이감
- ✅ Mobile-First: 모바일 우선 설계
- ✅ Accessible: WCAG 2.2 준수

**차별화 포인트**:
- 부드러운 모서리 (8-12px)
- 최소한의 경계선 (shadow 중심)
- 차분한 중성 배경
- 집중적인 액센트 컬러 사용
- 읽기 쉬운 타이포그래피

**개발 시작 전 확인사항**:
1. Tailwind CSS 설정 완료
2. Pretendard 폰트 로드
3. 컴포넌트 체크리스트 확인
4. 접근성 테스트 도구 준비

---

**문서 버전**: 1.0  
**최종 수정**: 2025-01-29  
**문의**: 디자인 팀
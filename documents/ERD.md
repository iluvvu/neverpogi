CTO님, 제안해주신 **Smart Fridge Manager (Lite MVP)**의 요구사항을 검토했습니다.

현재 "단일 사용자(Single Logical User)", "Supabase 직접 연동", "LLM Context 제공용 데이터"라는 제약 조건 하에서, 복잡한 관계형 모델링은 오버엔지니어링입니다.

가장 실용적이고 빠른 개발을 위해 **단일 엔티티(Single Table)** 전략을 확정하고, 이에 맞춘 상세 설계를 문서화해 드립니다.

---

# 📂 Smart Fridge Manager (Lite MVP) 데이터베이스 설계서

## 1. 아키텍처 요약 및 설계 의도

이 설계는 **'오직 재료 관리와 LLM 프롬프트 생성'**이라는 핵심 가치에 집중합니다.

* **설계 철학:** Extreme Minimalism (극단적 간소화)
* **핵심 전략:** 모든 복잡도(사용자 구분, 레시피 저장 등)를 제거하고, Supabase를 단순 JSON 저장소보다 약간 더 구조화된 형태의 **Persistence Layer**로만 활용합니다.
* **데이터 흐름:** Client ↔ Supabase (CRUD) → Client ↔ LLM (Context Injection)

---

## 2. ERD (Entity Relationship Diagram)

Lite MVP 범위 내에서는 관계(Relationship)가 존재하지 않는 **단일 테이블 구조**입니다.

```mermaid
erDiagram
    ingredients {
        uuid id PK "기본키 (UUID)"
        text name "재료명"
        numeric quantity "수량"
        text unit "단위 (g, 개, ml 등)"
        text category "카테고리 (채소, 육류 등)"
        date expiry_date "유통기한 (NULL 허용)"
        text memo "비고/메모"
        timestamptz created_at "생성일시"
        timestamptz updated_at "수정일시"
    }

```

---

## 3. 엔티티 정의 (Entity Definition)

### `ingredients` (냉장고 재료)

사용자가 보유한 식재료의 상태를 저장하는 유일한 테이블입니다. 이 데이터는 LLM에게 "현재 내가 가진 재료 목록"을 제공하는 **Context Window의 원천 데이터**가 됩니다.

* **생략된 엔티티 및 사유:**
* `users`: 단일 논리 사용자이므로 불필요.
* `recipes`: LLM이 실시간 생성하므로 저장하지 않음.
* `histories`: MVP 범위 제외.



---

## 4. 속성 명세 (Attribute Specification)

| 컬럼명 | 데이터 타입 | Nullable | Default | 설명 및 제약사항 |
| --- | --- | --- | --- | --- |
| **id** | `uuid` | NO | `gen_random_uuid()` | Supabase 표준 PK 전략 사용 |
| **name** | `text` | NO | - | 재료 이름 (예: '양파', '삼겹살') |
| **quantity** | `numeric` | NO | `1` | 수량. 소수점 허용 (예: 0.5 kg). `CHECK (quantity >= 0)` |
| **unit** | `text` | YES | `'개'` | 수량 단위. (Free text 허용) |
| **category** | `text` | YES | `'기타'` | 필터링 및 LLM 힌트용 (냉장, 냉동, 실온 등) |
| **expiry_date** | `date` | YES | `NULL` | 유통기한. 시분초 불필요하므로 `date` 타입 사용 |
| **memo** | `text` | YES | `NULL` | 사용자 메모 (LLM이 참고할 특이사항) |
| **created_at** | `timestamptz` | NO | `now()` | 정렬 기준 (최신순 등) |
| **updated_at** | `timestamptz` | YES | `now()` | 수정 시 갱신 |

---

## 5. 기본키 및 인덱스 전략 (PK & Index Strategy)

### 기본키 (Primary Key)

* **Column:** `id`
* **Strategy:** `UUID v4`
* **이유:** 보안성, 유일성 보장, 추후 데이터 마이그레이션(User ID 도입 등) 시 충돌 방지. Supabase/PostgreSQL에서 가장 권장되는 방식입니다.

### 인덱스 (Index Recommendations)

데이터 볼륨이 적어(200 row 미만) Full Scan도 빠르지만, 습관적인 Best Practice를 위해 최소한만 적용합니다.

1. **`idx_ingredients_expiry`**: `expiry_date` (ASC)
* *목적:* "유통기한 임박 재료"를 상단에 노출하거나 LLM에게 우선적으로 사용하라고 지시할 때 빠른 조회.


2. **`idx_ingredients_created`**: `created_at` (DESC)
* *목적:* 대시보드 기본 정렬(최신 등록순).



---

## 6. 제약 조건 및 데이터 무결성 (Constraints)

DB 레벨에서 최소한의 방어 로직을 수행합니다.

1. **수량 음수 방지:**
* `CONSTRAINT check_quantity_non_negative CHECK (quantity >= 0)`


2. **재료명 필수:**
* `NOT NULL` 제약 조건 적용 (빈 문자열 처리는 클라이언트 또는 트리거에서 방어).



---

## 7. 보안 및 RLS (Row Level Security)

**⚠️ 중요: 개발 단계(Development Mode) 설정**

현재 요구사항(No Auth, Public Anon Key)에 따라 **모든 방문자가 동일한 데이터를 보고 수정할 수 있는 상태**입니다. 이는 MVP 시연용으로는 적합하나, 실제 배포 시에는 위험합니다.

* **현재 정책:** `RLS: Disabled` 또는 `Enable RLS` 후 `Allow All (True)` 정책 적용.
* **Supabase 설정:**
```sql
-- 개발용: 누구나 읽기/쓰기 가능 (위험하므로 프로덕션 금지)
create policy "Enable all access for dev"
on ingredients for all
using (true)
with check (true);

```


* **보안 트레이드오프:** 로그인 과정이 없어 UX는 극도로 단순해지나, API Key가 노출되면 데이터가 삭제될 위험이 있음을 인지해야 합니다.

---

## 8. Supabase 특화 고려사항

1. **Realtime Subscription:**
* Supabase의 Realtime 기능을 `ingredients` 테이블에 활성화(`on`)해두면, 클라이언트에서 별도의 새로고침 없이 재료 추가/삭제가 즉시 UI에 반영됩니다. (UX 만족도 상승)


2. **Data Type:**
* PostgreSQL의 `timestamptz` (Timezone 포함)를 사용하여, 글로벌 배포 시에도 클라이언트 로컬 시간대 변환 이슈를 방지합니다.



---

## 9. Future Migration (Phase 2 대비)

Lite MVP 이후 확장을 고려할 때 필요한 변경점입니다. 현재 구조를 유지하되, 다음 컬럼 추가만으로 확장이 가능합니다.

1. **멀티 유저 지원:**
* `auth.users` 테이블과 연동되는 `user_id (uuid)` 컬럼 추가.
* RLS 정책을 `auth.uid() == user_id`로 변경.


2. **레시피 저장 기능:**
* `recipes` 테이블 생성 및 `recipe_ingredients` 교차 테이블(M:N) 추가.



---

## 💡 결론: 왜 이 설계가 Lite MVP에 최적화되었는가?

1. **속도:** 테이블 생성 스크립트 하나로 백엔드 준비가 끝납니다. (5분 이내 설정 완료)
2. **비용:** Join 연산이 전혀 없어 Supabase 무료 티어에서도 리소스 소모가 거의 없습니다.
3. **LLM 친화적:** 테이블 구조가 단순(Flat)하여, `JSON.stringify(ingredients)` 결과를 그대로 LLM 프롬프트에 넣어도 토큰 소모가 적고 LLM이 이해하기 쉽습니다.
# quokka-log (@quo77a) 퍼스널 브랜드 가이드

AI가 매끈하고 획일적인 화면과 도식을 쏟아내는 시대에, **호기심 많은 엔지니어가 깨끗한 순백 노트에 만년필로 직접 그린 스케치북 감성**으로 차별화하기 위한 공식 디자인 시스템입니다. 블로그(`https://quo77a.github.io/quokka-log/`), LinkedIn 카드, 발표 자료, 기술 다이어그램 모두 이 규칙을 따릅니다.

---

## 1. 브랜드 슬로건 & 페르소나

- **헤드라인**: `"Curious Quokka"`
- **공식 마스코트 (`images/avatar.png`)**: **스누피(Peanuts) 모티프 미니멀 단선 펜화 쿼카** (`@quo77a`)
  - 털 결 해칭이나 과하게 부푼 볼살을 넣지 않고, 매끈한 단일 검정 잉크 외곽선·작은 점 눈·까만 타원형 코·슬림한 얼굴 라인으로 담백하게 그림
  - 기본 포즈는 순백 바탕(`#FFFFFF`) 위에서 옆모습(3/4 측면)으로 몸을 살짝 숙여 동그란 돋보기로 바닥의 작은 별을 관찰하는 호기심 많은 모습
- **핵심 인상**: 어렵고 추상적인 인프라·AI·보안 원리를 한 겹 아래까지 파고들어 손그림 노트로 명쾌하게 풀어주는 엔지니어

---

## 2. 컬러 & 노트 질감 토큰

| 역할 | 색상 코드 | 설명 |
| :--- | :--- | :--- |
| **배경 (Clean White Paper)** | `#FFFFFF` | 노란 기를 뺀 깔끔한 순백 종이 바탕 + 은은한 뉴트럴 도트 모눈(`22px` 간격) |
| **카드 표면 (Card Surface)** | `#FFFFFF` | 잉크 테두리(`1.5px solid #27272A`)와 오프셋 그림자(`3~4px`)가 들어간 순백 카드 |
| **만년필 잉크 (Primary Ink)** | `#18181B` / `#27272A` | 본문 텍스트, 손그림 박스 외곽선, 밑줄, 쿼카 펜화 라인 |
| **보조 서피스 (Neutral Surface)** | `#F4F4F5` / `#FAFAFA` | 배지, 태그, 표 헤더, 코드 블록, 콜아웃 배경 (노란 틴트 배제) |

> **원칙**: 전체 웹 화면은 노란 미색 기운 없이 **깨끗한 순백(`#FFFFFF`) 바탕 + 검정 만년필 잉크** 중심으로 구성하고, 도식 안에서만 필요시 최소한의 파스텔 하이라이트를 절제해 사용합니다.

---

## 3. 타이포그래피 시스템 (2번 스케치북 조합)

| 영역 | 한글 서체 | 영문 서체 | 용도 |
| :--- | :--- | :--- | :--- |
| **히어로 슬로건 / 배지** | — | `Caveat` (700) | 블로그 로고(`jisu.log`), 메인 슬로건, 섹션 라벨, 카테고리 배지 |
| **글 제목 / 소제목 (`h1`~`h3`)** | `Gowun Dodum` (고운돋움) | `Gowun Dodum` | 딱딱한 기계식 고딕 대신 따뜻하고 단정한 인상을 주는 제목 |
| **본문 텍스트 (`body`)** | `Pretendard` | `Pretendard` | 긴 기술 아티클에서도 피로감 없이 읽히는 본문 가독성 확보 |
| **손글씨 메모 & 캡션** | `Gaegu` (개구쟁이체) | `Patrick Hand` | `✎ Jisu's Note` 콜아웃 박스 및 다이어그램 하단 캡션 |
| **코드 & 메타데이터** | `JetBrains Mono` | `JetBrains Mono` | 코드 블록, 날짜·읽기 시간 메타 정보 |

---

## 4. 시그니처 그림체 & 다이어그램 규칙

### 4-1. 대표 글 표지 일러스트 (`cover-*-bw.png`)
- **비율**: `16:9` 가로형
- **화풍**: Peanuts/Snoopy 스타일의 순백(`#FFFFFF`) 바탕 흑백 만년필 잉크 스팟 일러스트 (회색 그라데이션·컬러 없음, 웹에서는 `mix-blend-mode: multiply`로 크림지 위에 자연스럽게 합성)

### 4-2. 본문 아키텍처·개념 다이어그램 (`Editorial Ink Zine` 스타일)
모든 본문 기술 다이어그램과 LinkedIn 공유용 도식은 아래 5가지 요소를 고정합니다.
1. **바탕**: 깨끗한 순백(`#FFFFFF`) 종이 바탕 (크림·노란 배경색 금지)
2. **외곽선**: 손으로 그린 듯 자연스러운 검정 만년필 잉크 박스 + 모서리 미세 사선 해칭(Corner Hatching) + 손그림 화살표
3. **원포인트 형광펜**: 상단 제목 밑줄과 각 단계 소제목 뒤에만 **머스타드 형광펜(`#F6D365`)** 스와이프 적용 (파랑·초록·빨강 등 다른 색상 배제)
4. **레터링**: 둥글고 또렷한 손글씨풍 텍스트로 핵심 키워드만 간결하게 표기
5. **쿼카 한 줄 코멘트**: 우측 하단 구석에 **스누피 모티프 미니멀 흑백 단선 쿼카**(털 해칭·통통한 볼살 금지, 돋보기·안경·포인터 소품 활용 가능)가 말풍선으로 핵심 통찰 한 줄을 던짐

### 4-3. 다이어그램 생성 프롬프트 템플릿
새 글을 쓸 때 아래 템플릿의 `[...]` 부분만 바꿔 생성하면 언제든 동일한 화풍을 유지할 수 있습니다.

```text
Create a 16:9 technical diagram in the exact "Editorial Ink Zine" hand-drawn style on a crisp pure white paper background (#FFFFFF), using black fountain-pen ink lines (with subtle corner hatching on boxes and sketchy thick arrows) and minimal soft yellow highlighter (#FFE070) swipes ONLY on headers (NO cream/yellowish background tint, NO other colors).
Title at top in neat rounded hand-lettering with a long mustard highlighter underline: "[DIAGRAM TITLE]"
Show [2 or 3] connected hand-drawn ink boxes:
- Box 1 header (mustard highlighter): "[1. STEP ONE]" — bullets: [SHORT BULLETS]
- Box 2 header (mustard highlighter): "[2. STEP TWO]" — bullets: [SHORT BULLETS]
- Box 3 header (mustard highlighter): "[3. STEP THREE]" — bullets: [SHORT BULLETS]
In the bottom-right corner, draw a minimalist Peanuts/Snoopy-inspired smooth single-line black-and-white ink Quokka (slim face, tiny dot eyes, black oval nose, NO fur strokes or chubby cheeks, holding a magnifying glass or wearing round glasses) with a hand-drawn speech bubble saying: "[SHORT 3-5 WORD TAKEAWAY!]".
Keep every word neat, large, legible, and accurately spelled with generous whitespace.
```

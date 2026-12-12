# 안예리 홈페이지 · Art You Read

웹툰 창작과 연구를 소개하는 개인 홈페이지입니다. GitHub Pages로 무료로 운영합니다.

- 주소: **https://ahnyeri.com**
- 영어로 바로 열기: **https://ahnyeri.com/?lang=en** (해외 편집자·심사자에게 보낼 때)
- 도메인은 가비아에서 샀습니다. 가비아 **My가비아**에서 만료일을 확인하고 기한 안에 연장해 주세요. 연장하지 않으면 주소가 끊깁니다.

## 들어 있는 파일

| 파일 | 하는 일 | 고칠 일 |
|---|---|---|
| `index.html` | 홈페이지 첫 화면과 Works·Research·Contact | 자주 |
| `about.html` | AYR 자기소개 페이지 (웹툰, 연구, 학력, 수상, QR) | 가끔 |
| `cv.html` | 전체이력 페이지 (AYR의 '전체이력' 버튼) | 이력이 늘 때 |
| `exhibitions.html` | 전시 그림만 모은 페이지 | 가끔 |
| `papers.html` | 논문·발표 원문 페이지 | 가끔 |
| `papers/` | 논문 PDF 폴더 | 가끔 |
| `projects.html` | 작품활동 그림 페이지 | 가끔 |
| `annyeong-yeobo.html` | 〈안녕여보〉 영상 페이지 | 가끔 |
| `videos/` | 영상 파일 폴더 (유튜브를 쓰면 필요 없음) | 드물게 |
| `images/` | 작품 그림 폴더 | 자주 |
| `style.css` | 색, 글꼴, 배치 | 가끔 |
| `fonts/` | 본문 글꼴 페이퍼로지(Paperlogy) 웹폰트와 라이선스(OFL.txt) | 없음 |
| `script.js` | 한국어/English 전환, 그림 크게 보기 | 없음 |
| `logo.svg` | 예전 로고 (AYR 사인). 지금 왼쪽 위에는 글자 'Art You Read'가 나옵니다 | 없음 |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | 브라우저 탭·휴대폰 홈 화면 아이콘 (AYR 사인) | 없음 |
| `CNAME` | ahnyeri.com 주소 연결 | **절대 지우거나 고치지 마세요** |

---

## 고치는 기본 순서 (모든 수정에 공통)

1. PC에서 [github.com/ahnyeri/ahnyeri.github.io](https://github.com/ahnyeri/ahnyeri.github.io)에 로그인한 상태로 들어갑니다.
2. 고칠 파일 이름을 누릅니다.
3. 오른쪽 위 **연필 아이콘(Edit this file)** 을 누릅니다.
4. 고칩니다. 맥은 ⌘F, 윈도우는 Ctrl+F로 바꿀 글자를 찾으면 빠릅니다.
5. 오른쪽 위 초록색 **Commit changes...** → 창이 뜨면 무엇을 고쳤는지 짧게 적고(예: `전시 1건 추가`) 다시 **Commit changes**.
6. 1~10분 뒤 https://ahnyeri.com 을 새로고침해서 확인합니다.
   - 저장소 위쪽 **Actions** 탭에서 맨 위 항목이 초록 체크(✓)면 반영 완료, 빨간 X면 반영 실패입니다.
   - 휴대폰에 예전 화면이 남아 있으면 브라우저를 껐다 켜거나 몇 분 더 기다립니다.

> 휴대폰 브라우저로도 고칠 수는 있지만, 화면이 좁아 실수하기 쉬우니 PC를 권합니다.

---

## 1. 글 고치기 (`index.html`)

**규칙은 하나입니다. `>` 와 `<` 사이의 글자만 바꾸세요.** 꺾쇠 `< >` 안쪽(태그)은 건드리지 않습니다.

예: 강의 제목을 바꿀 때

```html
<li><span class="when">2026.05</span><span lang="ko">부산대학교 특강 〈작품 기획서 작성법〉</span><span lang="en">Guest lecture, Pusan National University: [How to Write a Project Proposal]</span></li>
```

- `2026.05` → 날짜
- `lang="ko"` 뒤의 글 → 한국어 화면에 보이는 글
- `lang="en"` 뒤의 글 → 영어 화면에 보이는 글

한 항목은 늘 **한국어**와 **영어**가 짝입니다. 둘 다 고쳐 주세요.
영어가 따로 없는 항목은 두 화면에 같은 글이 보입니다.

### 항목 추가하기
1. 비슷한 기존 항목 한 줄(`<li>` 로 시작해 `</li>` 로 끝나는 줄)을 통째로 복사합니다.
2. 바로 아래에 붙여 넣고 글자만 바꿉니다.
3. 최근 것이 위에 오도록 순서를 맞춥니다.

웹툰 표지 칸은 `<figure class="work">` 부터 `</figure>` 까지가 한 덩어리입니다. 덩어리째 복사해 붙여 넣고, 그림 파일 이름(`images/...jpg`, 두 곳)과 글자를 바꿉니다.
제작 참여・대외활동, 전시・프로젝트, 강의 및 프로듀싱은 글 목록이라 `<li>` 한 줄만 복사하면 됩니다.

진행 중인 일은 날짜를 `2026.09 ~ 현재`처럼 적습니다.

### 섹션별 찾는 법
파일 안에서 아래 글자를 찾으면 해당 구역이 나옵니다.

| 홈페이지 구역 | 찾을 글자 |
|---|---|
| 첫 화면 (타이틀 Art You Read, 부제, Works 버튼) | `첫 화면` |
| Works (대표작, 제작 참여・대외활동, 전시・프로젝트, 강의 및 프로듀싱) | `═ 작업` |
| Research (관심 주제, 논문 및 발표, 학술 활동) | `═ 연구` |
| Contact | `═ 연락` |

### AYR 자기소개 페이지 (`about.html`)
위쪽 메뉴의 **AYR**을 누르면 열리는 페이지입니다. 가운데에 이름·'웹툰을 그리고 연구합니다.'·메일 주소·QR코드·'전체이력' 버튼이 있고, 아래에 웹툰·연구·학력·수상 목록이 있습니다.
- '전체이력' 버튼은 `cv.html`로 갑니다. 홈페이지 곳곳의 이력을 한곳에 모은 페이지라, 새 이력은 원래 자리와 `cv.html`에 함께 넣어 주세요.
- 소개 문장은 `<p lang="ko">`와 `<p lang="en">`을 함께 고쳐 주세요.
- 학력·수상은 한 줄이 `<li>` 하나입니다. 위 줄을 복사해 날짜와 글자만 바꾸면 됩니다.
- 웹툰·연구 목록도 한 줄이 `<li>` 하나입니다. 새 논문을 papers.html에 올린 뒤 여기에도 연도와 제목을 추가해 주세요.
- QR코드는 `images/qr-whatsapp.png`, `qr-instagram.png`, `qr-kakaotalk.png`, `qr-line.png`입니다. 바꿀 때는 같은 이름으로 올리고, 링크 주소(`href`)도 함께 바꿔 주세요.

### 웹툰 링크 바꾸기
웹툰 표지와 제목을 누르면 연재처로 이동합니다. 한 작품에 주소가 두 개 있습니다.

- `href="…"` : 한국어 화면에서 열리는 주소
- `data-href-en="…"` : 영어 화면에서 열리는 주소 (없으면 한국어 주소로 열립니다)

링크가 없는 웹툰은 `<button class="frame …">` 로 되어 있어, 누르면 표지를 크게 보여 줍니다. 링크를 달려면 이미 링크가 있는 〈사랑은 비를 타고〉 덩어리를 참고해 `<a class="frame …" href="주소" target="_blank" rel="noopener">` 로 바꾸면 됩니다.

### 전시 그림 페이지 (`exhibitions.html`)
전시 그림만 모은 페이지입니다. 홈페이지 전시 목록의 제목을 누르면 이 페이지의 해당 작품으로 이동하고, 그림을 누르면 크게 볼 수 있습니다. 목록에서는 모든 그림이 4:5 비율로 가운데가 채워져 보이고(가장자리가 잘릴 수 있음), 누르면 원래 비율 전체가 보입니다.

- 작품을 추가할 때는 `exhibitions.html`에서 `<figure class="work" id="…">` 덩어리를 복사하고 `id`와 그림 이름을 바꿉니다.
- `index.html` 전시 목록에도 한 줄을 추가하고, 제목 링크를 `exhibitions.html#그 id`로 맞춰 주세요.

### 논문 원문 페이지 (`papers.html`)
Research의 논문 제목이나 '원문 보기'를 누르면 이 페이지로 이동합니다. `papers` 폴더에 PDF를 정해진 이름으로 올리면 컴퓨터에서는 페이지 안에서 바로 읽을 수 있고, 'PDF 열기'와 '내려받기' 버튼도 생깁니다. 휴대폰에서는 'PDF 열기' 버튼으로 엽니다. 파일이 없으면 '원문 준비 중'으로 보입니다.

| 파일 이름 (`papers` 폴더) | 논문 |
|---|---|
| `15se-rating.pdf` | 「15세이용가는 어떻게 전달되는가」 『만화애니메이션연구』 게재본 |
| `15se-rating-coweko-winter.pdf` | 같은 논문의 2026 겨울 COWEKO 발표 원고 |
| `digital-creative-environment.pdf` | 「디지털 창작환경의 역할」 2026 봄 COWEKO 발표 |

- 논문을 추가할 때는 `papers.html`에서 `<article class="paper-entry" id="…">` 덩어리를 복사하고 `id`와 PDF 이름을 바꾼 뒤, `index.html` 논문 제목 링크를 `papers.html#그 id`로 맞춰 주세요.
- 학술지 논문(『만화애니메이션연구』)은 PDF 대신 학술지 링크로 연결합니다. 게재 후 KCI·DBpia 등의 논문 주소를 `papers.html`의 `<div class="ext" data-href="">` 따옴표 안에 넣으면 '학술지에서 읽기' 버튼이 생깁니다. 그 전까지는 '학술지 게재 후 링크가 연결됩니다'로 보입니다.

### 작품활동 페이지 (`projects.html`)
Works의 작품활동 제목이나 '작품 보기'를 누르면 이 페이지의 해당 작품으로 이동합니다. 그림을 누르면 크게 볼 수 있습니다.

그림은 **이름 뒤에 번호를 붙여** `images` 폴더에 올리면 순서대로 자동으로 나타납니다. 여러 쪽짜리 만화도 번호만 이어서 올리면 됩니다. (번호가 중간에 빠지면 그 앞까지만 보입니다.)

| 작품 | 올릴 파일 이름 |
|---|---|
| ‘민락문화캠핑, 골목길주민 북토크’ 일러스트 | `project-minrak-camping-1.jpg`, `-2.jpg` … |
| 수필 〈오미마〉 표지 | `project-omima-1.jpg` … |
| 〈이너뷰티 클리닉〉 | 표지(`serial-innerbeauty.jpg`) 다음에 `project-innerbeauty-1.jpg` … |
| 〈사랑은 비를 타고〉 | 표지(`serial-loverain.jpg`) 다음에 `project-loverain-1.jpg` … |
| 〈기이한고〉 | 표지(`serial-giihango.jpg`) 다음에 `project-giihango-1.jpg` … |
| 〈안녕여보〉 스틸 이미지 | `project-annyeongyeobo-1.jpg` … |
| 〈팔도 떡방〉 만화 | `project-paldo-tteokbang-1.jpg` … `-4.jpg` |
| 〈청춘 일러스트〉 삽화 | `project-kbs-youth-1.jpg` … |
| 〈스토커〉 캐릭터 콘셉트와 만화 | `project-stalker-1.jpg` … `-5.jpg` |

- 작품을 추가할 때는 `projects.html`에서 `<article class="project" id="…">` 덩어리를 복사하고 `id`, `data-base` 이름, 글자를 바꾼 뒤, `index.html` 작품활동 목록에도 `projects.html#그 id` 링크를 걸어 주세요.

### 〈안녕여보〉 영상 페이지 (`annyeong-yeobo.html`)
AYR 페이지 수상의 〈안녕여보〉나 작품활동 페이지의 '영상 보기'를 누르면 이 페이지로 이동합니다. 영상을 넣는 방법은 둘 중 하나입니다.

1. **유튜브 (권장)**: 유튜브에 올린 뒤(일부공개도 가능) 주소를 `annyeong-yeobo.html`의 `data-youtube=""` 따옴표 안에 붙여 넣습니다.
2. **파일**: `videos` 폴더에 `annyeong-yeobo.mp4` 이름으로 올립니다. (25MB 이하)

둘 다 없으면 '영상 준비 중'으로 보입니다.

### 기사 링크
Works › 제작 참여・대외활동의 만화규장각 인터뷰와 기획기사는 만화규장각 기사로 연결되어 있습니다. 새 기사를 추가할 때는 그 줄을 복사해 `href="…"` 주소와 제목을 바꾸면 됩니다.

---

## 2. 그림 넣기·바꾸기 (`images/`)

1. 저장소에서 `images` 폴더를 누릅니다.
2. 오른쪽 위 **Add file → Upload files**.
3. 그림 파일을 끌어다 놓고 **Commit changes**.

**파일 이름이 아래와 정확히 같아야 합니다.** 영문 소문자, 확장자는 `.jpg` (`.JPG`, `.jpeg`, `.png`, `.heic`는 인식되지 않습니다).
같은 이름으로 다시 올리면 그림이 바뀝니다. 그림이 없는 칸에는 올려야 할 파일 이름이 회색 칸으로 보입니다.

| 파일 이름 | 들어가는 곳 | 권장 비율 |
|---|---|---|
| `serial-innerbeauty.jpg` | 웹툰 〈이너뷰티 클리닉〉 표지 | 세로 3:4 |
| `serial-loverain.jpg` | 웹툰 〈사랑은 비를 타고〉 표지 | 세로 3:4 |
| `serial-giihango.jpg` | 웹툰 〈기이한고〉 표지 | 세로 3:4 |
| `ex-putto-place.jpg` + `-thumb.jpg` | 전시 〈풋토의 자리〉 | 자유 |
| `ex-world.jpg` + `-thumb.jpg` | 전시 〈세계〉 | 자유 |
| `ex-his-name-is-putto.jpg` + `-thumb.jpg` | 전시 〈His Name is Putto〉 | 자유 |
| `ex-innerbeauty.jpg` + `-thumb.jpg` | 전시 〈이너뷰티 클리닉〉 | 자유 |
| `ex-call-him-putto.jpg` + `-thumb.jpg` | 전시 〈Call Him Put-to〉 | 자유 |
| `ex-unknown-sprout.jpg` + `-thumb.jpg` | 전시 〈미지의 새싹〉 | 자유 |
| `ex-kcm-newyear-2027.jpg` + `-thumb.jpg` | 한국만화박물관 2027 신년카툰전 | 자유 |
| `ex-coweko-winter-2026.jpg` + `-thumb.jpg` | 한국만화웹툰학회 겨울 국제초대전 | 자유 |

전시 그림은 두 장씩 올립니다. `ex-….jpg`는 누르면 보이는 큰 그림(긴 변 2400px 정도), `ex-…-thumb.jpg`는 목록용 작은 그림(긴 변 1000px 정도)입니다. 저장소가 공개라 원본 해상도 파일은 올리지 않는 것이 좋습니다.

### 그림 크기 권장
| 종류 | 비율 | 권장 크기 | 용량 |
|---|---|---|---|
| 웹툰 표지 `serial-…jpg` | 세로 3:4 | 1200×1600px | 1MB 이하 |
| 전시 그림 `ex-…jpg` | 원본 비율 그대로 | 긴 변 2000~2400px | 2MB 이하 |
| 작품활동 그림 `project-…jpg` | 원본 비율 그대로 | 긴 변 2000~2400px | 2MB 이하 |
| 논문 `papers/…pdf` | – | – | 25MB 이하 (브라우저 업로드 한도) |

- 웹툰 표지는 3:4가 아니면 칸에 맞춰 가운데가 보이도록 잘립니다.
- 전시 그림은 목록에서 4:5로 채워 보이고, 누르면 원래 비율로 보입니다. 작품활동 그림은 원래 비율 그대로 보여 줍니다.
- JPG 품질 80% 정도로 저장하면 화질과 용량이 알맞습니다.
- 인쇄용 CMYK 파일은 화면에서 색이 틀어지니 RGB(sRGB)로 바꿔 저장하세요.
- 그림을 지우려면 `images` 폴더에서 파일을 눌러 오른쪽 위 **…** → **Delete file**.

---

## 3. 색 바꾸기 (`style.css`)

파일 맨 위 `:root { ... }` 안의 `#FFFFFF` 같은 색 값만 바꾸면 사이트 전체에 반영됩니다. 각 줄 옆에 무슨 색인지 설명이 있습니다.

`style.css`나 `script.js`를 고친 뒤에는 모든 `.html` 파일 위쪽의 `?v=18`(각 두 곳)을 `?v=19`으로 바꿔 주세요(다음엔 20, 21…). 그래야 방문자 브라우저가 예전 디자인을 붙잡고 있지 않습니다.

---

## 잘못 고쳤을 때

1. 방금 고친 파일을 열고 오른쪽 위 **History**(시계 아이콘)를 누릅니다. 수정 기록이 최근 순으로 나옵니다.
2. 잘못 고친 바로 전 기록 줄의 **`<>` 버튼**(Browse repository at this point)을 누르면 그때의 저장소가 열립니다.
3. 같은 파일을 열고 오른쪽 위 **복사 아이콘(Copy raw file)** 으로 내용 전체를 복사합니다.
4. 현재 파일의 Edit 화면에서 전체 선택(⌘A / Ctrl+A) 후 붙여 넣고 Commit 하면 원래대로 돌아갑니다.

어렵다면 Claude에게 "홈페이지를 어제 상태로 되돌려줘"라고 부탁해도 됩니다.

## 하지 말 것

- `CNAME` 파일 지우기·고치기 (ahnyeri.com 연결이 끊깁니다)
- `.html`, `style.css`, `script.js` 파일 이름 바꾸기
- 개인정보 올리기: 이 저장소와 수정 기록은 **누구나 볼 수 있습니다.** 생년월일·전화번호·집 주소, 심사 중인 논문 초안, 설문 원자료는 올리지 마세요. 한 번 올리면 지워도 기록에 남습니다.

---

## 확인할 것

- [x] 공동저자 영문 표기: Yoon Kiheon
- [ ] 영어 화면의 대괄호 `[ ]` 제목과 전시·기관 영문명은 임시 번역입니다. 공식 영문명이 있으면 바꿔 주세요.
- [ ] 플랫폼 영문 표기: KTOON, Blice, Comictong
- [x] 영어 작품명: 〈Uncanny High School〉(기이한고), 〈NASSA〉(나싸), 〈Open Middle Closing〉(오미마), 〈The last goodbye〉(안녕여보)
- [ ] 봄 학술대회 논문 PDF (`papers/digital-creative-environment.pdf`)
- [ ] 〈이너뷰티 클리닉〉, 〈기이한고〉 볼 수 있는 주소 (케이툰 2025.12.31, 블라이스 2026.06.30 서비스 종료)
- [ ] 『만화애니메이션연구』 게재 후 논문 주소 (`papers.html`의 `data-href`)
- [x] 〈안녕여보〉 영상: 유튜브 https://youtu.be/F5AA0oWfE0U

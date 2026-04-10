# 🦁 Animal Lion — 내 얼굴은 어떤 동물상일까?

사진을 업로드하면 AI가 얼굴을 분석해 가장 닮은 동물상을 알려주는 React 앱입니다.

## 화면 구성

| 화면 | 설명 |
|------|------|
| **로그인/회원가입** | JWT 인증 |
| **홈** | 서비스 소개 및 시작 버튼 |
| **업로드** | 사진 선택 및 미리보기 |
| **로딩** | 분석 중 애니메이션 |
| **결과** | 동물상 유사도 차트 및 공유 |

## 실행 방법

```bash
npm install
npm run dev
```

## 폴더 구조

```
animal_lion/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx
│   ├── index.jsx
│   ├── index.css
│   ├── api/
│   │   └── auth.js
│   └── components/
│       ├── LoginPage.jsx / AuthPage.css
│       ├── RegisterPage.jsx
│       ├── HomePage.jsx / HomePage.css
│       ├── UploadPage.jsx / UploadPage.css
│       ├── LoadingPage.jsx / LoadingPage.css
│       └── ResultPage.jsx / ResultPage.css
├── API.md
└── README.md
```

---

## API 명세서

### 엔드포인트 목록

#### animal

| 기능 | 사용자 | Method | URL | param | 설명 | 기타 |
|------|--------|--------|-----|-------|------|------|
| 얼굴 분석 | 유저 | POST | /api/analyze | | 이미지를 업로드하여 동물상 유사도를 분석합니다. | 이미지 파일 필수 |
| 결과 조회 | 유저 | GET | /api/results/{result_id} | result_id | ID를 사용하여 분석 결과를 조회합니다. | |
| 동물 목록 | 유저 | GET | /api/animals | | 분석에 사용되는 동물 목록을 조회합니다. | |

#### 인증

| 기능 | 사용자 | Method | URL | param | 설명 | 기타 |
|------|--------|--------|-----|-------|------|------|
| 로그인 하기 | 유저 | POST | /auth/login | | 로그인 합니다. | |
| 회원가입 | 유저 | POST | /auth/register | | 회원가입 합니다. | |

---

### 상세 명세

---

### 얼굴 분석

- **카테고리** : animal
- **설명** : 이미지를 업로드하여 동물상 유사도를 분석합니다.
- **Method** : POST
- **URL** : /api/analyze
- **param** : 비어 있음
- **기타** : multipart/form-data 형식으로 전송
- **사용자** : 유저

#### Request

| key | 설명 | value 타입 | 옵션 | Nullable | 예시 |
|-----|------|-----------|------|----------|------|
| image | 분석할 이미지 파일 | File (jpg, png, webp) | | X | image.jpg |

#### Query parameter

없음

#### Response

| key | 설명 | value 타입 | 옵션 | Nullable | 예시 |
|-----|------|-----------|------|----------|------|
| id | 분석 결과 고유 ID | String | | X | "anlz_1234567890" |
| topAnimal | 가장 유사한 동물 정보 | Object | | X | `{ name, emoji, score, description }` |
| topAnimal.name | 동물상 이름 | String | | X | "곰상" |
| topAnimal.emoji | 이모지 | String | | X | "🐻" |
| topAnimal.score | 유사도 (0~100) | Number | | X | 87 |
| topAnimal.description | 인상 설명 | String | | X | "듬직하고 포근한 인상" |
| scores | 전체 동물 유사도 배열 (score 내림차순) | Array\<AnimalScore\> | | X | |
| createdAt | 생성 시각 (ISO 8601) | String | | X | "2026-04-10T12:00:00Z" |

#### Example

```json
{
  "id": "anlz_1234567890",
  "topAnimal": {
    "name": "곰상",
    "emoji": "🐻",
    "score": 87,
    "description": "듬직하고 포근한 인상"
  },
  "scores": [
    { "name": "곰상",     "emoji": "🐻", "score": 87, "description": "듬직하고 포근한 인상" },
    { "name": "강아지상", "emoji": "🐶", "score": 6,  "description": "귀엽고 친근한 인상" },
    { "name": "고양이상", "emoji": "🐱", "score": 3,  "description": "시크하고 도도한 인상" },
    { "name": "여우상",   "emoji": "🦊", "score": 2,  "description": "영리하고 세련된 인상" },
    { "name": "토끼상",   "emoji": "🐰", "score": 1,  "description": "사랑스럽고 순한 인상" },
    { "name": "사자상",   "emoji": "🦁", "score": 1,  "description": "카리스마 넘치는 인상" },
    { "name": "호랑이상", "emoji": "🐯", "score": 0,  "description": "강렬하고 당당한 인상" }
  ],
  "createdAt": "2026-04-10T12:00:00Z"
}
```

#### Status

| status | response content |
|--------|-----------------|
| 200 | 분석 성공 |
| 400 | INVALID_IMAGE — 이미지 파일이 아니거나 형식 불일치 |
| 400 | NO_FACE_DETECTED — 얼굴을 감지할 수 없음 |
| 413 | FILE_TOO_LARGE — 파일 크기 초과 (최대 10MB) |
| 429 | RATE_LIMIT — 요청 횟수 초과 (1분당 10회) |
| 500 | ANALYSIS_FAILED — 분석 서버 오류 |

---

### 결과 조회

- **카테고리** : animal
- **설명** : ID를 사용하여 분석 결과를 조회합니다.
- **Method** : GET
- **URL** : /api/results/{result_id}
- **param** : result_id
- **기타** : 결과는 생성 후 24시간 보관
- **사용자** : 유저

#### Request

없음

#### Query parameter

없음

#### Response

| key | 설명 | value 타입 | 옵션 | Nullable | 예시 |
|-----|------|-----------|------|----------|------|
| id | 분석 결과 고유 ID | String | | X | "anlz_1234567890" |
| topAnimal | 가장 유사한 동물 정보 | Object | | X | |
| scores | 전체 동물 유사도 배열 | Array\<AnimalScore\> | | X | |
| createdAt | 생성 시각 (ISO 8601) | String | | X | "2026-04-10T12:00:00Z" |

#### Example

```json
{
  "id": "anlz_1234567890",
  "topAnimal": {
    "name": "곰상",
    "emoji": "🐻",
    "score": 87,
    "description": "듬직하고 포근한 인상"
  },
  "scores": [ "..." ],
  "createdAt": "2026-04-10T12:00:00Z"
}
```

#### Status

| status | response content |
|--------|-----------------|
| 200 | 조회 성공 |
| 404 | 해당 ID의 결과 없음 |

---

### 동물 목록

- **카테고리** : animal
- **설명** : 분석에 사용되는 동물 목록을 조회합니다.
- **Method** : GET
- **URL** : /api/animals
- **param** : 비어 있음
- **기타** : 비어 있음
- **사용자** : 유저

#### Request

없음

#### Query parameter

없음

#### Response

| key | 설명 | value 타입 | 옵션 | Nullable | 예시 |
|-----|------|-----------|------|----------|------|
| animals | 동물 목록 배열 | Array\<Animal\> | | X | |
| animals[].name | 동물상 이름 | String | | X | "곰상" |
| animals[].emoji | 이모지 | String | | X | "🐻" |
| animals[].description | 인상 설명 | String | | X | "듬직하고 포근한 인상" |

#### Example

```json
{
  "animals": [
    { "name": "곰상",     "emoji": "🐻", "description": "듬직하고 포근한 인상" },
    { "name": "강아지상", "emoji": "🐶", "description": "귀엽고 친근한 인상" },
    { "name": "고양이상", "emoji": "🐱", "description": "시크하고 도도한 인상" },
    { "name": "여우상",   "emoji": "🦊", "description": "영리하고 세련된 인상" },
    { "name": "토끼상",   "emoji": "🐰", "description": "사랑스럽고 순한 인상" },
    { "name": "사자상",   "emoji": "🦁", "description": "카리스마 넘치는 인상" },
    { "name": "호랑이상", "emoji": "🐯", "description": "강렬하고 당당한 인상" }
  ]
}
```

#### Status

| status | response content |
|--------|-----------------|
| 200 | 조회 성공 |

---

### 로그인 하기

- **카테고리** : 인증
- **설명** : 로그인 합니다.
- **Method** : POST
- **URL** : /auth/login
- **param** : 비어 있음
- **기타** : 비어 있음
- **사용자** : 유저

#### Request

| key | 설명 | value 타입 | 옵션 | Nullable | 예시 |
|-----|------|-----------|------|----------|------|
| username | 로그인 아이디 | String | | X | "foo" |
| password | 로그인 비밀번호 | String | | X | "foo" |

#### Query parameter

없음

#### Response

| key | 설명 | value 타입 | 옵션 | Nullable | 예시 |
|-----|------|-----------|------|----------|------|
| accessToken | 액세스 토큰 | String | | X | "eyJhbGci..." |
| refreshToken | 리프레시 토큰 | String | | X | "eyJhbGci..." |

#### Example

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Status

| status | response content |
|--------|-----------------|
| 200 | 로그인 성공 |
| 400 | 요청 값 유효성 오류 |
| 401 | 아이디 또는 비밀번호 불일치 |

---

### 회원가입

- **카테고리** : 인증
- **설명** : 회원가입 합니다.
- **Method** : POST
- **URL** : /auth/register
- **param** : 비어 있음
- **기타** : 비어 있음
- **사용자** : 유저

#### Request

| key | 설명 | value 타입 | 옵션 | Nullable | 예시 |
|-----|------|-----------|------|----------|------|
| username | 사용할 아이디 | String | | X | "foo" |
| password | 사용할 비밀번호 | String | | X | "foo" |
| nickname | 닉네임 | String | O | O | "홍길동" |

#### Query parameter

없음

#### Response

| key | 설명 | value 타입 | 옵션 | Nullable | 예시 |
|-----|------|-----------|------|----------|------|
| id | 생성된 유저 ID | String | | X | "user_abc123" |
| username | 아이디 | String | | X | "foo" |

#### Example

```json
{
  "id": "user_abc123",
  "username": "foo"
}
```

#### Status

| status | response content |
|--------|-----------------|
| 201 | 회원가입 성공 |
| 400 | 요청 값 유효성 오류 |
| 409 | 이미 존재하는 아이디 |

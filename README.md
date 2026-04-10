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

## 실제 API 연동

`src/api/auth.js`의 BASE_URL과 `App.jsx`의 `analyzeImage` 주석을 활성화하세요.

자세한 API 명세는 [API.md](./API.md)를 참고하세요.

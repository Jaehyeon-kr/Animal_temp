# 🦁 Animal Lion — 내 얼굴은 어떤 동물상일까?

사진을 업로드하면 AI가 얼굴을 분석해 가장 닮은 동물상을 알려주는 React 앱입니다.

## 화면 구성

| 화면 | 설명 |
|------|------|
| **홈** | 서비스 소개 및 시작 버튼 |
| **업로드** | 사진 선택 및 미리보기 |
| **로딩** | 분석 중 애니메이션 |
| **결과** | 동물상 유사도 차트 및 공유 |

## 실행 방법

```bash
cd animal_lion
npm install
npm start
```

## 폴더 구조

```
animal_lion/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx              # 페이지 라우팅 및 API 호출
│   ├── index.js
│   ├── index.css
│   └── components/
│       ├── HomePage.jsx / .css
│       ├── UploadPage.jsx / .css
│       ├── LoadingPage.jsx / .css
│       └── ResultPage.jsx / .css
├── API.md                   # API 명세서
└── README.md
```

## 실제 API 연동

`src/App.jsx`의 `analyzeImage` 함수에서 주석 처리된 fetch 코드를 활성화하세요.

```js
const formData = new FormData();
formData.append('image', dataURLtoBlob(imageDataUrl));
const res = await fetch('/api/analyze', { method: 'POST', body: formData });
const data = await res.json();
```

자세한 API 명세는 [API.md](./API.md)를 참고하세요.

import React, { useState } from 'react';
import { getAccessToken, clearTokens } from './api/auth';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import HomePage from './components/HomePage';
import UploadPage from './components/UploadPage';
import LoadingPage from './components/LoadingPage';
import ResultPage from './components/ResultPage';

const PAGES = {
  LOGIN: 'login',
  REGISTER: 'register',
  HOME: 'home',
  UPLOAD: 'upload',
  LOADING: 'loading',
  RESULT: 'result',
};

export default function App() {
  const [page, setPage] = useState(
    getAccessToken() ? PAGES.HOME : PAGES.LOGIN
  );
  const [uploadedImage, setUploadedImage] = useState(null);
  const [result, setResult] = useState(null);

  const handleLogin = () => setPage(PAGES.HOME);

  const handleLogout = () => {
    clearTokens();
    setPage(PAGES.LOGIN);
  };

  const handleUpload = (imageDataUrl) => {
    setUploadedImage(imageDataUrl);
    setPage(PAGES.LOADING);
    analyzeImage(imageDataUrl);
  };

  const analyzeImage = async (imageDataUrl) => {
    try {
      // 실제 API 연동 시 아래 코드 사용
      // const formData = new FormData();
      // formData.append('image', dataURLtoBlob(imageDataUrl));
      // const res = await fetch('/api/analyze', {
      //   method: 'POST',
      //   headers: authHeader(),
      //   body: formData,
      // });
      // const data = await res.json();

      await new Promise((r) => setTimeout(r, 2000));
      const mockResult = getMockResult();
      setResult(mockResult);
      setPage(PAGES.RESULT);
    } catch (err) {
      alert('분석 중 오류가 발생했습니다.');
      setPage(PAGES.UPLOAD);
    }
  };

  const handleRetry = () => {
    setUploadedImage(null);
    setResult(null);
    setPage(PAGES.HOME);
  };

  return (
    <div>
      {page === PAGES.LOGIN && (
        <LoginPage
          onLogin={handleLogin}
          onGoRegister={() => setPage(PAGES.REGISTER)}
        />
      )}
      {page === PAGES.REGISTER && (
        <RegisterPage
          onLogin={handleLogin}
          onGoLogin={() => setPage(PAGES.LOGIN)}
        />
      )}
      {page === PAGES.HOME && (
        <HomePage
          onStart={() => setPage(PAGES.UPLOAD)}
          onLogout={handleLogout}
        />
      )}
      {page === PAGES.UPLOAD && (
        <UploadPage onUpload={handleUpload} onBack={() => setPage(PAGES.HOME)} />
      )}
      {page === PAGES.LOADING && <LoadingPage />}
      {page === PAGES.RESULT && (
        <ResultPage result={result} userImage={uploadedImage} onRetry={handleRetry} />
      )}
    </div>
  );
}

function getMockResult() {
  const animals = [
    { name: '곰상',     emoji: '🐻', description: '듬직하고 포근한 인상' },
    { name: '강아지상', emoji: '🐶', description: '귀엽고 친근한 인상' },
    { name: '고양이상', emoji: '🐱', description: '시크하고 도도한 인상' },
    { name: '여우상',   emoji: '🦊', description: '영리하고 세련된 인상' },
    { name: '토끼상',   emoji: '🐰', description: '사랑스럽고 순한 인상' },
    { name: '사자상',   emoji: '🦁', description: '카리스마 넘치는 인상' },
    { name: '호랑이상', emoji: '🐯', description: '강렬하고 당당한 인상' },
  ];

  const shuffled = [...animals].sort(() => Math.random() - 0.5);
  let remaining = 100;
  const scores = shuffled.map((animal, i) => {
    if (i === shuffled.length - 1) return { ...animal, score: remaining };
    const score =
      i === 0
        ? Math.floor(Math.random() * 20) + 75
        : Math.floor(Math.random() * (remaining / (shuffled.length - i)));
    remaining -= score;
    return { ...animal, score };
  });

  scores.sort((a, b) => b.score - a.score);
  return { id: Date.now().toString(), topAnimal: scores[0], scores };
}

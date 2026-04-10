import React, { useEffect, useState } from 'react';
import './LoadingPage.css';

const MESSAGES = [
  '얼굴 특징을 분석하는 중...',
  '동물과 비교하는 중...',
  '결과를 계산하는 중...',
  '거의 다 됐어요!',
];

export default function LoadingPage() {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-page">
      <div className="loading-card">
        <div className="loading-spinner">🦊</div>
        <p className="loading-msg">{MESSAGES[msgIndex]}</p>
        <div className="loading-bar">
          <div className="loading-bar-fill" />
        </div>
      </div>
    </div>
  );
}

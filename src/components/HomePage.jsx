import React from 'react';
import './HomePage.css';

const SAMPLE_ANIMALS = ['🐻', '🐶', '🦊', '🐱', '🦁', '🐰'];

export default function HomePage({ onStart, onLogout }) {
  return (
    <div className="home-page">
      <div className="home-header">
        <span className="badge">동물상 테스트</span>
        <button className="logout-btn" onClick={onLogout}>로그아웃</button>
      </div>

      <h1 className="home-title">
        내 얼굴은 어떤<br />
        <span className="highlight">동물상</span>일까?
      </h1>
      <p className="home-subtitle">사진 한 장으로 나의 동물상을 알아보세요</p>

      <div className="animal-grid">
        {SAMPLE_ANIMALS.map((emoji, i) => (
          <div key={i} className="animal-card">
            <span className="animal-emoji">{emoji}</span>
          </div>
        ))}
      </div>

      <div className="home-buttons">
        <button className="btn-primary" onClick={onStart}>
          사진 분석하기
        </button>
        <button className="btn-secondary">
          갤러리에서 가져오기
        </button>
      </div>

      <p className="home-notice">
        업로드한 사진은 분석 후 즉시 삭제됩니다.
      </p>
    </div>
  );
}

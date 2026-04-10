import React from 'react';
import './ResultPage.css';

export default function ResultPage({ result, userImage, onRetry }) {
  if (!result) return null;

  const { topAnimal, scores } = result;

  return (
    <div className="result-page">
      <div className="result-header">
        <span className="badge">분석 완료!</span>
      </div>

      <h2 className="result-title">
        나의 동물상은<br />
        <span className="highlight">{topAnimal.name}</span>!
      </h2>

      <div className="result-top-card">
        <div className="top-images">
          {userImage && (
            <img src={userImage} alt="내 사진" className="user-photo" />
          )}
          <span className="vs-emoji">{topAnimal.emoji}</span>
        </div>
        <div className="top-score-badge">{topAnimal.score}%</div>
        <p className="top-desc">{topAnimal.description}</p>
      </div>

      <div className="score-list">
        <h3 className="score-list-title">전체 동물상 유사도</h3>
        {scores.map((animal, i) => (
          <div key={i} className="score-row">
            <span className="score-emoji">{animal.emoji}</span>
            <span className="score-name">{animal.name}</span>
            <div className="score-bar-wrap">
              <div
                className="score-bar-fill"
                style={{ width: `${animal.score}%` }}
              />
            </div>
            <span className="score-pct">{animal.score}%</span>
          </div>
        ))}
      </div>

      <div className="result-buttons">
        <button className="btn-primary" onClick={onRetry}>
          다시 테스트하기
        </button>
        <button className="btn-secondary" onClick={() => {
          if (navigator.share) {
            navigator.share({ title: '내 동물상 테스트 결과', text: `나의 동물상은 ${topAnimal.name} (${topAnimal.score}%)!` });
          } else {
            alert('공유 기능은 모바일 환경에서 지원됩니다.');
          }
        }}>
          결과 공유하기
        </button>
      </div>
    </div>
  );
}

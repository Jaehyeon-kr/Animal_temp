import React, { useState } from 'react';
import { register, login, saveTokens } from '../api/auth';
import './AuthPage.css';

export default function RegisterPage({ onLogin, onGoLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('아이디와 비밀번호를 입력해주세요.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await register(username, password, nickname);
      // 회원가입 성공 후 자동 로그인
      const { accessToken, refreshToken } = await login(username, password);
      saveTokens(accessToken, refreshToken);
      onLogin();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <span className="auth-emoji">🦁</span>
        <h2 className="auth-title">회원가입</h2>

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="auth-label">아이디</label>
          <input
            className="auth-input"
            type="text"
            placeholder="아이디를 입력하세요"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
          />

          <label className="auth-label">비밀번호</label>
          <input
            className="auth-input"
            type="password"
            placeholder="비밀번호를 입력하세요"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
          />

          <label className="auth-label">닉네임 (선택)</label>
          <input
            className="auth-input"
            type="text"
            placeholder="닉네임을 입력하세요"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
          />

          {error && <p className="auth-error">{error}</p>}

          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? '처리 중...' : '회원가입'}
          </button>
        </form>

        <p className="auth-switch">
          이미 계정이 있으신가요?{' '}
          <button className="link-btn" onClick={onGoLogin}>
            로그인
          </button>
        </p>
      </div>
    </div>
  );
}

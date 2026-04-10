const BASE_URL = '/auth';

// 로그인 → accessToken, refreshToken 반환
export async function login(username, password) {
  const res = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || '로그인에 실패했습니다.');
  return data; // { accessToken, refreshToken }
}

// 회원가입
export async function register(username, password, nickname) {
  const res = await fetch(`${BASE_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, nickname }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || '회원가입에 실패했습니다.');
  return data; // { id, username }
}

// 토큰 저장
export function saveTokens(accessToken, refreshToken) {
  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
}

// 토큰 제거 (로그아웃)
export function clearTokens() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
}

// 저장된 accessToken 반환
export function getAccessToken() {
  return localStorage.getItem('accessToken');
}

// 인증 헤더 생성
export function authHeader() {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

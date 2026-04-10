import React, { useRef, useState } from 'react';
import './UploadPage.css';

export default function UploadPage({ onUpload, onBack }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('이미지 파일만 업로드 가능합니다.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      setPreview(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = () => {
    if (!preview) {
      alert('사진을 먼저 선택해주세요.');
      return;
    }
    onUpload(preview);
  };

  return (
    <div className="upload-page">
      <button className="back-btn" onClick={onBack}>← 뒤로</button>

      <h2 className="upload-title">내 사진 올리기</h2>
      <p className="upload-desc">얼굴이 잘 보이는 정면 사진을 올려주세요</p>

      <div
        className={`upload-area ${preview ? 'has-preview' : ''}`}
        onClick={() => inputRef.current.click()}
      >
        {preview ? (
          <img src={preview} alt="미리보기" className="preview-img" />
        ) : (
          <div className="upload-placeholder">
            <span className="upload-icon">📷</span>
            <span className="upload-hint">클릭하여 사진 선택</span>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />

      {preview && (
        <button className="change-btn" onClick={() => inputRef.current.click()}>
          다른 사진 선택
        </button>
      )}

      <button
        className={`btn-primary ${!preview ? 'disabled' : ''}`}
        onClick={handleAnalyze}
        disabled={!preview}
      >
        동물상 분석하기 🔍
      </button>
    </div>
  );
}

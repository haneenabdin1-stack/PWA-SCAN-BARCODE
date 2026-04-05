import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';

const OffersPage = ({ isAr }) => {
  const history = useHistory();
  const [loading, setLoading] = useState(true);

  // الرابط المباشر للملف
   // --- الروابط المطلوبة ---
        // const response = await fetch('http://localhost/AISeo/pub/rest/V1/specialoffers/pdf');
        // const data = await response.json();
        // const fullPdfUrl = `http://localhost/AISeo/pub${data.file}`;
        const pdfUrl = `https://www.fao.org/4/i1111e/i1111e.pdf`; // رابطك الأصلي
    
  // نستخدم محرك Google Viewer مع إضافة حيلة الـ Https لضمان العمل على الأيفون
  const viewerUrl = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(pdfUrl)}`;

  return (
    <div style={styles.container}>
      {/* هيدر Glassmorphism احترافي */}
      <div style={styles.glassHeader}>
        <button style={styles.backBtn} onClick={() => history.goBack()}>
          {isAr ? '✕ رجوع' : '✕ Back'}
        </button>
        <div style={styles.headerTitle}>
          <span style={styles.liveDot}></span>
          {isAr ? 'مجلة العروض' : 'Offers Magazine'}
        </div>
      </div>

      <div style={styles.viewerContainer}>
        {loading && (
          <div style={styles.loader}>
            <div className="modern-spinner"></div>
            <p>{isAr ? 'جاري فتح المجلة...' : 'Opening Magazine...'}</p>
          </div>
        )}
        
        {/* نستخدم Iframe مع خاصية تسمح بالتمرير السلس على iOS */}
        <iframe
          src={viewerUrl}
          style={styles.iframe}
          frameBorder="0"
          onLoad={() => setLoading(false)}
          title="Offers Viewer"
        ></iframe>
      </div>

      {/* زر "الخطة ب" - إذا لم يظهر الملف يضغط المستخدم هنا */}
      <div style={styles.footer}>
        <a href={pdfUrl} target="_blank" rel="noreferrer" style={styles.downloadLink}>
          {isAr ? 'تواجه مشكلة؟ افتح الملف مباشرة 📥' : 'Issues? Open File Directly 📥'}
        </a>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: '100dvh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#000',
  },
  glassHeader: {
    padding: '15px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'rgba(20, 20, 20, 0.8)',
    backdropFilter: 'blur(15px)',
    WebkitBackdropFilter: 'blur(15px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    zIndex: 10,
  },
  backBtn: {
    background: 'rgba(255, 255, 255, 0.1)',
    color: '#fff',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '12px',
    fontWeight: '600',
  },
  headerTitle: {
    color: '#fff',
    fontSize: '18px',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  liveDot: {
    width: '10px',
    height: '10px',
    backgroundColor: '#32d74b', // لون أخضر Apple
    borderRadius: '50%',
    boxShadow: '0 0 10px #32d74b',
  },
  viewerContainer: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#1c1c1e',
  },
  iframe: {
    width: '100%',
    height: '100%',
    border: 'none',
  },
  loader: {
    position: 'absolute',
    top: '50%', left: '50%',
    transform: 'translate(-50%, -50%)',
    textAlign: 'center',
    color: '#888',
    zIndex: 1
  },
  footer: {
    padding: '20px',
    textAlign: 'center',
    background: '#000',
  },
  downloadLink: {
    color: '#0a84ff',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '500'
  }
};

// إضافة الـ Spinner للـ CSS
const styleSheet = document.createElement("style");
styleSheet.innerHTML = `
  .modern-spinner {
    width: 35px; height: 35px;
    border: 3px solid rgba(255,255,255,0.1);
    border-top: 3px solid #0a84ff;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    margin: 0 auto 15px;
  }
  @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
`;
document.head.appendChild(styleSheet);

export default OffersPage;
import React, { useState, useRef, useCallback } from 'react';
import { Html5Qrcode } from "html5-qrcode";
import { useQuery } from '@apollo/client';
import { useHistory } from 'react-router-dom';
import { GET_PRODUCT_BY_SKU_LIKE } from '../graphql/cartQueries';
import ProductPage from './ProductPage';

const BarcodeScanner = ({ cart, setCart, isAr, selectedLang, setSelectedLang }) => {
  const history = useHistory();
  const [scannedSku, setScannedSku] = useState(null);
  const [isScannerActive, setIsScannerActive] = useState(false);
  const [error, setError] = useState(null);
  const qrInstance = useRef(null);

  // وظيفة بدء الكاميرا (تستدعى بحدث من المستخدم)
  const handleStartScanner = async () => {
    setError(null);
    setIsScannerActive(true);

    // ننتظر جزء من الثانية ليتأكد React من ظهور الـ div
    setTimeout(async () => {
      try {
        const html5QrCode = new Html5Qrcode("reader");
        qrInstance.current = html5QrCode;

        const config = { 
          fps: 20, 
          qrbox: { width: 250, height: 200 },
          aspectRatio: 1.0 
        };

        await html5QrCode.start(
          { facingMode: "environment" },
          config,
          (text) => {
            navigator.vibrate?.(60);
            setScannedSku(text);
            stopScanner();
          }
        );
      } catch (err) {
        console.error(err);
        setError(isAr ? "فشل تشغيل الكاميرا" : "Camera failed");
        setIsScannerActive(false);
      }
    }, 300);
  };

  const stopScanner = async () => {
    if (qrInstance.current && qrInstance.current.isScanning) {
      await qrInstance.current.stop();
      qrInstance.current.clear();
      qrInstance.current = null;
    }
    setIsScannerActive(false);
  };

  const { data, loading } = useQuery(GET_PRODUCT_BY_SKU_LIKE, {
    variables: { sku: scannedSku?.trim() },
    skip: !scannedSku,
  });

  const retry = () => {
    setScannedSku(null);
    setIsScannerActive(false);
  };

  return (
    <div style={styles.page}>
      {!scannedSku && (
        <>
          <h1 style={styles.title}>Barcatch</h1>
          
          <div style={styles.topActions}>
            <select value={selectedLang} style={styles.select} onChange={e => setSelectedLang(e.target.value)}>
              <option value="ar">العربية</option>
              <option value="en">English</option>
            </select>
            <button style={styles.cartBtn} onClick={() => history.push('/CartView')}>
               🛒 {cart.reduce((sum, i) => sum + i.qty, 0)}
            </button>
          </div>

          <button style={styles.offersBtn} onClick={() => history.push('/offers')}>
             🔥 {isAr ? 'عروض اليوم الحصرية' : 'Today\'s Offers'}
          </button>

          {!isScannerActive ? (
            <div style={styles.startZone}>
              <button style={styles.mainStartBtn} onClick={handleStartScanner}>
                {isAr ? 'اضغط للمسح الآن 📷' : 'Tap to Start Scanning 📷'}
              </button>
              <p style={{marginTop: 15, color: '#666'}}>
                {isAr ? 'اضغط للبدء في فحص الأسعار' : 'Tap to start checking prices'}
              </p>
            </div>
          ) : (
            <div style={styles.scannerContainer}>
              <div id="reader" style={{ width: '100%', minHeight: '300px' }}></div>
              <div style={styles.laser}></div>
              <button style={styles.stopBtn} onClick={stopScanner}>
                {isAr ? 'إلغاء' : 'Cancel'}
              </button>
            </div>
          )}

          {error && <p style={{color: 'red', marginTop: 10}}>{error}</p>}
        </>
      )}

      {loading && <div style={styles.status}>{isAr ? 'جاري جلب البيانات...' : 'Fetching...'}</div>}

      {scannedSku && data?.products?.items?.[0] && (
        <ProductPage
          product={data.products.items[0]}
          cart={cart}
          setCart={setCart}
          isAr={isAr}
          onBack={retry}
        />
      )}

      {scannedSku && !loading && !data?.products?.items?.[0] && (
        <div style={styles.notFound}>
<p>{isAr ? 'عذراً، لم نجد المنتج' : 'Product Not Found'}</p>
          <strong style={{fontSize: '20px', display: 'block', margin: '10px'}}>{scannedSku}</strong>
                    <button style={styles.retryBtn} onClick={retry}>{isAr ? 'إعادة' : 'Retry'}</button>
        </div>
      )}
{/* الكود الذي يعرض اللوجو فقط إذا لم يتم مسح شيء بعد */}
{!scannedSku && (
  <div style={{ marginTop: '5px', width: '100%', display: 'flex', justifyContent: 'center' }}>
    <img 
      alt="logo" 
      src="src/icons/venia_circle_144.png" 
      style={{ width: '100%', height: 'auto', opacity: 0.5 }} 
    />
  </div>
)}
    </div>
  );
};

const styles = {
  page: { textAlign: 'center', padding: '20px', backgroundColor: '#fff', minHeight: '100vh' },
  title: { fontSize: '30px', fontWeight: '900', marginBottom: '15px' },
  topActions: { display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '15px' },
  select: { padding: '10px', borderRadius: '25px', border: '1px solid #ddd' },
  cartBtn: { background: '#000', color: '#fff', padding: '10px 20px', borderRadius: '25px', border: 'none' },
  offersBtn: { 
    background: 'linear-gradient(45deg, #f093fb 0%, #f5576c 100%)', 
    color: '#fff', padding: '15px', borderRadius: '15px', width: '100%', 
    maxWidth: '320px', border: 'none', fontWeight: 'bold', marginBottom: '25px' 
  },
  startZone: { padding: '40px 20px', border: '2px dashed #ccc', borderRadius: '25px', backgroundColor: '#fafafa' },
  mainStartBtn: { background: '#000', color: '#fff', padding: '18px 40px', borderRadius: '30px', border: 'none', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' },
  scannerContainer: { position: 'relative', maxWidth: '380px', margin: '0 auto', borderRadius: '30px', overflow: 'hidden', border: '5px solid #000' },
  laser: { position: 'absolute', top: '50%', left: '10%', right: '10%', height: '2px', background: '#00ff00', animation: 'scan 2s infinite', zIndex: 10 },
  stopBtn: { position: 'absolute', bottom: '10px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(255,0,0,0.7)', color: '#fff', border: 'none', padding: '5px 15px', borderRadius: '15px', zIndex: 11 },
  status: { marginTop: 20, fontWeight: 'bold' },
  notFound: { padding: 20, background: '#fff0f0', borderRadius: '20px' },
  retryBtn: { background: '#000', color: '#fff', padding: '10px 25px', borderRadius: '20px', border: 'none', marginTop: 10 }
};

export default BarcodeScanner;

 // --- الروابط المطلوبة ---
        // const response = await fetch('http://localhost/AISeo/pub/rest/V1/specialoffers/pdf');
        // const data = await response.json();
        // const fullPdfUrl = `http://localhost/AISeo/pub${data.file}`;
      //  const fullPdfUrl = `https://www.fao.org/4/i1111e/i1111e.pdf`; // رابطك الأصلي
    
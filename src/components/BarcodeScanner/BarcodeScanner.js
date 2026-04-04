import React, { useEffect, useRef, useState } from 'react';
import { BrowserMultiFormatReader, BarcodeFormat } from '@zxing/browser';
import { useQuery } from '@apollo/client';
import { useHistory } from 'react-router-dom';
import { GET_PRODUCT_BY_SKU_LIKE } from '../graphql/cartQueries';
import ProductPage from './ProductPage';

const BarcodeScanner = ({ cart, setCart, isAr, selectedLang, setSelectedLang }) => {
  const videoRef = useRef(null);
  const readerRef = useRef(null);
  const history = useHistory();
  const [scannedSku, setScannedSku] = useState(null);
  const [error, setError] = useState(null);
const stopCamera = () => {
  const video = videoRef.current;
  if (!video) return;

  const stream = video.srcObject;
  if (stream) {
    stream.getTracks().forEach(track => {
      if (track.readyState === 'live') {
        track.stop();
      }
    });
  }

  video.srcObject = null;
};

useEffect(() => {
  if (scannedSku) {
    stopCamera(); // 🛑 وقف الكاميرا فوراً
    return;
  }


   const handleVisibility = () => {
    if (document.hidden) {
      stopCamera(); // 🛑 Chrome يهدأ فوراً
    }
  };

    const stopOnBackground = () => {
    stopCamera();
  };

    document.addEventListener('visibilitychange', handleVisibility);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopOnBackground();
  });

  window.addEventListener('pagehide', stopOnBackground);
  window.addEventListener('blur', stopOnBackground);


  let active = true;
  let lastCode = null;

  const hints = new Map();
  hints.set('POSSIBLE_FORMATS', [
    BarcodeFormat.EAN_13,
    BarcodeFormat.EAN_8,
    BarcodeFormat.UPC_A
  ]);

  const reader = new BrowserMultiFormatReader(hints, {
    delayBetweenScanAttempts: 150
  });

  readerRef.current = reader;
if (videoRef.current?.srcObject) return;

  reader
    .decodeFromVideoDevice(null, videoRef.current, result => {
      if (!active || !result) return;

      const code = result.getText();
      if (code === lastCode) return;
      lastCode = code;

      navigator.vibrate?.(80);
      setScannedSku(code);
    })
    .catch(err => active && setError(err.message));

  return () => {
    active = false;
   // reader.reset();   // ❗ بدون stop()
       document.removeEventListener('visibilitychange', handleVisibility);
         document.removeEventListener('visibilitychange', stopOnBackground);
    window.removeEventListener('pagehide', stopOnBackground);
    window.removeEventListener('blur', stopOnBackground);

    stopCamera();     // ✅ إيقاف نظيف

  };
}, [scannedSku]);



  const { data, loading } = useQuery(GET_PRODUCT_BY_SKU_LIKE, {
    variables: { sku: scannedSku?.trim() },
    skip: !scannedSku
  });

  const retryScan = () => setScannedSku(null);

  return (
    <div style={{ padding:16, textAlign:'center' }}>
      {!scannedSku && (
        <>
          <h1>Price Checker</h1>
          <p>{isAr ? 'تحقق من سعر المنتج' : 'Check product price'}</p>

          <select value={selectedLang} style={styles.options} onChange={e => setSelectedLang(e.target.value)}>
            <option value="ar">العربية</option>
            <option value="en">English</option>
          </select>

          <button style={styles.cartBtn}onClick={() => history.push('/CartView')}>
            {isAr ? 'عرض السلة' : 'View Cart'} 🛒 {cart.reduce((sum,i)=>sum+i.qty,0)}
          </button>

          <div style={{ maxWidth:420, margin:'20px auto' }}>
            <video ref={videoRef} autoPlay muted playsInline style={{ width:'100%', height:260, objectFit:'cover' }} />
          </div>

          {error && <p>{error}</p>}
        </>
      )}
      {!scannedSku && <img alt="logo" src="src/icons/venia_circle_144.png" />}
      {loading && <p>{isAr ? 'جاري البحث…' : 'Loading…'}</p>}

      {scannedSku && data?.products?.items?.length > 0 && (
        <ProductPage
          product={data.products.items[0]}
          cart={cart}
          setCart={setCart}
          isAr={isAr}
          onBack={retryScan}
        />
      )}

      {scannedSku && !loading && (!data || data.products.items.length === 0) && (
        <>
          <p>{isAr ? 'المنتج غير موجود' : 'Product not found'} {scannedSku}</p>
          <button onClick={retryScan}>{isAr ? 'إعادة المسح' : 'Retry'}</button>
        </>
      )}
    </div>
  );
};

export default BarcodeScanner;


const styles = {
  page: { minHeight:'100vh', padding:16, fontFamily:'Inter, Arial,sans-serif', display:'flex', flexDirection:'column', alignItems:'center' },
  header: { textAlign:'center', marginBottom:14 },
  cartBtn: {
    background: "rgb(0, 0, 0)",
    color: "rgb(255, 255, 255)",
    padding: "10px 14px",
    borderRadius: "20px",
    cursor: "pointer",
    marginLeft: "1%",
    position: "initial",
    marginTop: "14px"
  },
  options: {
    background: "rgb(0, 0, 0)",
    color: "rgb(255, 255, 255)",
    padding: "7px 15px",
    borderRadius: "20px",
    cursor: "pointer",
    position: "initial",
    marginTop: "18px"
  },
  cameraBox: { width:'100%', maxWidth:420, border:'1px solid #ddd', borderRadius:12, overflow:'hidden', background:'#fafafa', position:'relative' },
  video: { width:'100%', height:260, objectFit:'cover' },
  scanLine: { position:'absolute', top:0, left:0, right:0, height:2, backgroundColor:'#000', animation:'scan 2s ease-in-out infinite' }
};

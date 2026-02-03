import React, { useEffect, useRef, useState } from 'react';
import { BrowserMultiFormatReader, BarcodeFormat } from '@zxing/browser';
import { useQuery } from '@apollo/client';
import { useHistory } from 'react-router-dom';
import { GET_PRODUCT_BY_SKU_LIKE } from './queries';
import ProductPage from './ProductPage';

const BarcodeScanner = ({ cart, setCart, isAr, selectedLang, setSelectedLang }) => {
    const videoRef = useRef(null);
    const history = useHistory();
    const [scannedSku, setScannedSku] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const hints = new Map();
        hints.set('POSSIBLE_FORMATS', [
            BarcodeFormat.EAN_13,
            BarcodeFormat.EAN_8,
            BarcodeFormat.UPC_A
        ]);
        const reader = new BrowserMultiFormatReader(hints, { delayBetweenScanAttempts: 150 });
        let controls, lastCode = null;

        reader.decodeFromVideoDevice(null, videoRef.current, result => {
            if (!result) return;
            let code = result.getText();
            if (code === lastCode) return;
            lastCode = code;
            if (navigator.vibrate) navigator.vibrate(80);
            setScannedSku(code);
        }).then(c => { controls = c; }).catch(err => setError(err.message));

        return () => controls?.stop();
    }, []);

    const { data, loading } = useQuery(GET_PRODUCT_BY_SKU_LIKE, {
        variables: { sku: scannedSku?.trim() },
        skip: !scannedSku
    });

    const retryScan = () => setScannedSku(null);

    return (
        <div style={styles.page}>
            {/* HEADER */}
            {!scannedSku && (
                <header style={styles.header}>
                    <h1>Price Checker</h1>
                    <p> {isAr ? 'تحقق من سعر المنتج' : 'Check product price'} </p>

                    <select value={selectedLang} onChange={e => setSelectedLang(e.target.value)} style={styles.options}>
                        <option value="ar">العربية</option>
                        <option value="en">English</option>
                    </select>

                    <button style={styles.cartBtn} onClick={() => history.push('/CartView')}>
                        {isAr ? 'عرض السلة' : 'View Cart'} 🛒 {cart.reduce((sum,i)=>sum+i.qty,0)}
                    </button>
                </header>
            )}

            {/* CAMERA */}
            {!scannedSku && (
                <div style={styles.cameraBox}>
                    <video ref={videoRef} autoPlay muted playsInline style={styles.video} />
                    <div style={styles.scanLine} />
                </div>
                
            )}

            <img alt="logo" style={{ marginTop: '50px' }} src ="src/icons/venia_circle_144.png"></img>

            {/* LOADING */}
            {loading && <p>{isAr ? 'جاري البحث…' : 'Loading…'}</p>}

            {/* PRODUCT FOUND */}
            {scannedSku && data?.products.items.length > 0 && (
                <ProductPage
                    product={data.products.items[0]}
                    cart={cart}
                    setCart={setCart}
                    isAr={isAr}
                    onBack={retryScan}
                />
            )}

            {/* PRODUCT NOT FOUND */}
            {scannedSku && !loading && (!data || data.products.items.length === 0) && (
                <>
                    <p>{isAr ? 'المنتج غير موجود' : 'Product not found'}</p>
                    <button onClick={retryScan}>{isAr ? 'إعادة المسح' : 'Retry'}</button>
                </>
            )}

            {error && <p>{error}</p>}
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


options
: {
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

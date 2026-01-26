import React, { useEffect, useRef, useState } from 'react';
import { BrowserMultiFormatReader, BarcodeFormat } from '@zxing/browser';
import { useQuery } from '@apollo/client';
import { GET_PRODUCT_BY_SKU_LIKE } from './queries';
import ProductPage from './ProductPage';

const BarcodeScanner = () => {
    const videoRef = useRef(null);
    const codeReaderRef = useRef('ar'); // ← تخزين codeReader
    const [scannedSku, setScannedSku] = useState(null);
    const [error, setError] = useState(null);
    const [selectedLang, setSelectedLang] = useState('ar'); // default store view
        const isAr = selectedLang === 'ar';

    // حفظ اللغة في localStorage عشان Apollo Client يستخدمها بالهيدر
    useEffect(() => {
        localStorage.setItem('selectedLang', selectedLang);
    }, [selectedLang]);

    useEffect(() => {
        const hints = new Map();
        hints.set('POSSIBLE_FORMATS', [
            BarcodeFormat.EAN_13,
            BarcodeFormat.EAN_8,
            BarcodeFormat.UPC_A
        ]);

        const codeReader = new BrowserMultiFormatReader(hints, {
            delayBetweenScanAttempts: 100
        });
        codeReaderRef.current = codeReader; // حفظه في ref

        let lastCode = null;

        codeReader.decodeFromVideoDevice(
            null,
            videoRef.current,
            (result) => {
                if (result) {
                    let code = result.getText();
                    const format = result.getBarcodeFormat();

                    if (format === BarcodeFormat.UPC_A && code.length === 12) {
                        code = '0' + code;
                    }

                    if (code === lastCode) return;
                    lastCode = code;

                    if (navigator.vibrate) navigator.vibrate(100);
                    setScannedSku(code);

                    // Logger عند المسح
                    console.log(`[Logger] SKU scanned: ${code}, Language: ${selectedLang}`);
                }
            }
        ).catch(err => setError('فشل في تشغيل الكاميرا: ' + err.message));

        return () => {
            // ← تحقق قبل الاستدعاء
            if (codeReaderRef.current && typeof codeReaderRef.current.reset === 'function') {
                codeReaderRef.current.reset();
            }
        };
    }, [selectedLang]);

    const { data, loading } = useQuery(GET_PRODUCT_BY_SKU_LIKE, {
        variables: { sku: scannedSku?.trim() },
        skip: !scannedSku,
        onCompleted: () => {
            console.log(`[Logger] Query completed for SKU: ${scannedSku}, Language: ${selectedLang}`);
        },
        onError: (err) => {
            console.log(`[Logger] Query error: ${err.message}`);
        }
    });

    const retryScan = () => setScannedSku(null);

    if (error) {
        return (
            <div style={styles.page}>
                <div style={styles.card}>
                <h2 style={styles.error}>
                    {isAr ? '⚠️ مشكلة في الكاميرا' : '⚠️ Camera Error'}
                </h2>                    <p>{error}</p>
                                    
                <button style={styles.button} onClick={retryScan}>
                    {isAr ? 'إعادة المحاولة' : 'Retry'}
                </button>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div style={styles.page}>
                <div style={styles.card}>
                    <div style={styles.loader}></div>
                    <p style={{ marginTop: 12 }}>جاري البحث عن المنتج…</p>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.page}>
           {!scannedSku && (
           <header style={styles.header}>
            <h1 style={styles.title}>{isAr ? 'Price Checker' : 'Price Checker'}</h1>
            <p style={styles.subtitle}>
                {isAr ? 'تحقق من سعر المنتج بسهولة' : 'Check product price easily'}
            </p>
            <div style={{ marginTop: 10 }}>
                <label>{isAr ? 'اختر اللغة: ' : 'Select Language: '}</label>
                <select
                    value={selectedLang}
                    onChange={(e) => setSelectedLang(e.target.value)}
                >
                    <option value="ar">العربية</option>
                    <option value="en">English</option>
                </select>
            </div>
           </header>
            )}
            {!scannedSku && (
            <div style={styles.cameraBox}>
                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    style={styles.video}
                />

                <div style={styles.scanLine}></div>

               <div style={styles.cameraHint}>
                  {isAr ? 'ضع الباركود داخل الإطار' : 'Place the barcode inside the frame'}
               </div>

            </div>
           )}

            {scannedSku && data && data.products.items.length > 0 ? (
                <div style={{ ...styles.card, ...styles.fadeIn }}>
                    <ProductPage product={data.products.items[0]}  selectedLang={selectedLang} />
                    <button style={styles.button} onClick={retryScan}>
                        مسح منتج آخر
                    </button>
                </div>
            ) : scannedSku ? (
                <div style={{ ...styles.card, ...styles.fadeIn }}>
                <h3>{isAr ? 'المنتج غير متوفر' : 'Product not found'}</h3>
                    <p style={styles.sku}>{scannedSku}</p>
                   <button style={styles.button} onClick={retryScan}>
                    {isAr ? 'إعادة المسح' : 'Retry Scan'}
                   </button>
                </div>
            ) : null}
        </div>
    );
};

export default BarcodeScanner;



/* ---------- PROFESSIONAL SUPERMARKET STYLES ---------- */

const styles = {
    page: {
        minHeight: '100vh',
        backgroundColor: '#fff',
        padding: 16,
        fontFamily: 'Inter, Arial, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
    },
    header: {
        textAlign: 'center',
        marginBottom: 14
    },
    title: {
        fontSize: 28,
        margin: 0,
        letterSpacing: '0.5px'
    },
    subtitle: {
        fontSize: 14,
        color: '#666'
    },
    cameraBox: {
        width: '100%',
        maxWidth: 420,
        border: '1px solid #ddd',
        borderRadius: 12,
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: '#fafafa'
    },
    video: {
        width: '100%',
        height: 260,
        objectFit: 'cover'
    },
    scanLine: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        backgroundColor: '#000',
        animation: 'scan 2s ease-in-out infinite'
    },
    cameraHint: {
        position: 'absolute',
        bottom: 12,
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: '#000',
        color: '#fff',
        padding: '6px 4px',
        borderRadius: 20,
        fontSize: 12
    },
    card: {
        width: '100%',
        maxWidth: 420,
        backgroundColor: '#fff',
        border: '1px solid #e5e5e5',
        borderRadius: 12,
        padding: 18,
        marginTop: 0,
        textAlign: 'center'
    },
    button: {
        marginTop: 16,
        width: '100%',
        padding: 14,
        fontSize: 16,
        backgroundColor: '#000',
        color: '#fff',
        border: 'none',
        borderRadius: 8,
        cursor: 'pointer',
        transition: 'transform 0.15s ease'
    },
    sku: {
        fontSize: 13,
        color: '#777'
    },
    error: {
        marginBottom: 10
    },
    loader: {
        width: 36,
        height: 36,
        border: '4px solid #ddd',
        borderTop: '4px solid #000',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
        margin: 'auto'
    },
    fadeIn: {
        animation: 'fadeIn 0.4s ease'
    }
};

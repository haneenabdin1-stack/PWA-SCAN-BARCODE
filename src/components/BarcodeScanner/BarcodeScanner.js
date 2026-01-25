import React, { useEffect, useRef, useState } from 'react';
import { BrowserMultiFormatReader, BarcodeFormat } from '@zxing/browser';
import { useQuery } from '@apollo/client';
import { GET_PRODUCT_BY_SKU_LIKE } from './queries';
import ProductPage from './ProductPage';

const BarcodeScanner = () => {
    const videoRef = useRef(null);
    const [scannedSku, setScannedSku] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const hints = new Map();
        // استبدال DecodeHintType.POSSIBLE_FORMATS بسلسلة نصية مباشرة
        hints.set('POSSIBLE_FORMATS', [
            BarcodeFormat.EAN_13,
            BarcodeFormat.EAN_8,
            BarcodeFormat.UPC_A,
            BarcodeFormat.UPC_E
        ]);

        const codeReader = new BrowserMultiFormatReader(hints, {
            delayBetweenScanAttempts: 100
        });

        let lastCode = null;

        codeReader.decodeFromVideoDevice(
            null,
            videoRef.current,
            (result, err) => {
                if (result) {
                    const code = result.getText();
                    if (code === lastCode) return;
                    lastCode = code;
                    if (navigator.vibrate) navigator.vibrate(200);
                    setScannedSku(code);
                }
            }
        ).catch(err => setError('فشل في تشغيل الكاميرا: ' + err.message));

        return () => codeReader.reset();
    }, []);

    const { data, loading } = useQuery(GET_PRODUCT_BY_SKU_LIKE, {
       variables: { sku: scannedSku?.trim() }, // استخدام eq فقط
        skip: !scannedSku
    });
console.log('Products like SKU:', data);

    const retryScan = () => setScannedSku(null);

    if (error) {
        return (
            <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto', textAlign: 'center', backgroundColor: '#ffebee', borderRadius: '8px', border: '1px solid #f44336' }}>
                <div style={{ fontSize: '48px', color: '#f44336' }}>⚠️</div>
                <h3 style={{ color: '#f44336' }}>خطأ في الكاميرا</h3>
                <p>{error}</p>
                <button onClick={retryScan} style={{ padding: '10px 20px', backgroundColor: '#f44336', color: '#fff', border: 'none', borderRadius: '4px' }}>إعادة المحاولة</button>
            </div>
        );
    }

    if (loading) {
        return (
            <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto', textAlign: 'center', backgroundColor: '#e3f2fd', borderRadius: '8px' }}>
                <div style={{ width: '40px', height: '40px', border: '4px solid #2196f3', borderTop: '4px solid transparent', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: 'auto 0 10px' }}></div>
                <p style={{ color: '#2196f3' }}>جاري البحث عن المنتج...</p>
            </div>
        );
    }


    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto', borderRadius: '12px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
            <h2 style={{ textAlign: 'center', fontSize: '28px', marginBottom: '20px' }}>📱 مسح الباركود</h2>
            <div style={{ position: 'relative', maxWidth: '640px', margin: 'auto', border: '2px solid #ddd', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
                <video ref={videoRef} style={{ width: '100%', display: 'block' }} autoPlay muted playsInline />
                {!scannedSku && (
                    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'white', backgroundColor: 'rgba(0,0,0,0.5)', padding: '10px', borderRadius: '4px', textAlign: 'center' }}>
                        قم بتوجيه الكاميرا نحو الباركود
                    </div>
                )}
            </div>

            {scannedSku && data && data.products.items.length > 0 ? (
                <div style={{ marginTop: '20px', textAlign: 'center' }}>
                    <ProductPage product={data.products.items[0]} />
                    <button onClick={retryScan} style={{ marginTop: '15px', padding: '10px 16px', backgroundColor: '#2196f3', color: '#fff', border: 'none', borderRadius: '6px' }}>🔄 إعادة المسح</button>
                </div>
            ) : scannedSku ? (
                <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#fff3cd', border: '1px solid #ffeaa7', borderRadius: '8px', textAlign: 'center', color: '#856404' }}>
                    ⚠️ المنتج غير متوفر (SKU: {scannedSku})
                    <button onClick={retryScan} style={{ display: 'block', margin: '15px auto 0', padding: '10px 16px', backgroundColor: '#2196f3', color: '#fff', border: 'none', borderRadius: '6px' }}>🔄 إعادة المسح</button>
            
                </div>
            ) : null}
        </div>
    );
};

export default BarcodeScanner;

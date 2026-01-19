import React, { useEffect, useRef, useState } from 'react';
import Quagga from 'quagga';
import { useQuery } from '@apollo/client';
import { GET_PRODUCT_BY_SKU } from './queries';
import ProductPage from './ProductPage';

const BarcodeScanner = () => {
    const videoRef = useRef(null);
    const [scannedSku, setScannedSku] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        Quagga.init({
            inputStream: {
                name: "Live",
                type: "LiveStream",
                target: videoRef.current,
                constraints: {
                    width: 640,
                    height: 480,
                    facingMode: "environment"
                }
            },
            locator: {
                patchSize: "medium",
                halfSample: true
            },
            numOfWorkers: 2,
            decoder: {
                readers: ["ean_reader", "upc_reader"]
            },
            locate: true
        }, (err) => {
            if (err) {
                setError("فشل في تهيئة الكاميرا: " + err.message);
                return;
            }
            Quagga.start();
        });

        Quagga.onDetected((result) => {
            const code = result.codeResult.code;
            setScannedSku(code);
            Quagga.stop();
        });

        return () => {
            Quagga.stop();
        };
    }, []);

    const { data, loading } = useQuery(GET_PRODUCT_BY_SKU, {
        variables: { sku: scannedSku },
        skip: !scannedSku
    });

    // دالة لإعادة المحاولة (إعادة تهيئة الكاميرا)
    const retryCamera = () => {
        setError(null);
        // إعادة تشغيل Quagga (يمكنك إضافة منطق إعادة التهيئة هنا إذا لزم الأمر)
        window.location.reload(); // بسيط، أو قم بإعادة استدعاء useEffect
    };

    // مكون للخطأ مع تصميم أفضل
    if (error) {
        return (
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px',
                backgroundColor: '#ffebee', // خلفية حمراء فاتحة
                border: '1px solid #f44336',
                borderRadius: '8px',
                maxWidth: '400px',
                margin: 'auto',
                textAlign: 'center'
            }}>
                <div style={{ fontSize: '48px', color: '#f44336', marginBottom: '10px' }}>⚠️</div> {/* أيقونة تحذير */}
                <h3 style={{ color: '#f44336', margin: '0 0 10px 0' }}>خطأ في الكاميرا</h3>
                <p style={{ color: '#333', margin: '0 0 20px 0' }}>{error}</p>
                <button 
                    onClick={retryCamera} 
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#f44336',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '16px'
                    }}
                >
                    إعادة المحاولة
                </button>
            </div>
        );
    }

    // مكون للتحميل مع spinner
    if (loading) {
        return (
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px',
                backgroundColor: '#e3f2fd', // خلفية زرقاء فاتحة
                borderRadius: '8px',
                maxWidth: '400px',
                margin: 'auto',
                textAlign: 'center'
            }}>
                <div style={{
                    width: '40px',
                    height: '40px',
                    border: '4px solid #2196f3',
                    borderTop: '4px solid transparent',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                    marginBottom: '10px'
                }}></div> {/* Spinner بسيط */}
                <p style={{ color: '#2196f3', margin: '0', fontSize: '18px' }}>جاري البحث عن المنتج...</p>
                <p style={{ color: '#666', margin: '5px 0 0 0', fontSize: '14px' }}>يرجى الانتظار قليلاً</p>
            </div>
        );
    }

return (
    <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px',
        backgroundColor: '#f9f9f9', // خلفية فاتحة للقسم
        borderRadius: '12px',
        maxWidth: '800px',
        margin: 'auto',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)' // ظل خفيف للعمق
    }}>
        <h2 style={{
            color: '#333',
            fontSize: '28px',
            marginBottom: '20px',
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
        }}>
            📱 مسح الباركود
        </h2>
        <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '640px',
            border: '2px solid #ddd',
            borderRadius: '8px',
            overflow: 'hidden',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)' // ظل للفيديو
        }}>
            <video ref={videoRef} style={{
                width: '100%',
                height: 'auto',
                display: 'block'
            }} />
            {!scannedSku && (
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    color: 'white',
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    padding: '10px',
                    borderRadius: '4px',
                    textAlign: 'center',
                    fontSize: '16px'
                }}>
                    قم بتوجيه الكاميرا نحو الباركود
                </div>
            )}
        </div>
        {scannedSku && data && data.products.items.length > 0 ? (
            <div style={{
                marginTop: '20px',
                width: '100%',
                textAlign: 'center'
            }}>
                <ProductPage product={data.products.items[0]} />
            </div>
        ) : scannedSku ? (
            <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#fff3cd', // خلفية صفراء للتحذير
                border: '1px solid #ffeaa7',
                borderRadius: '8px',
                textAlign: 'center',
                color: '#856404',
                fontSize: '16px'
            }}>
                ⚠️ المنتج غير متوفر (SKU: {scannedSku})
            </div>
        ) : null}
    </div>
);
};

// إضافة CSS للـ spinner (يمكن وضعها في ملف CSS منفصل)
const styles = `
@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
`;
// أضف هذا إلى ملف CSS أو استخدم styled-components إذا أردت.

export default BarcodeScanner;

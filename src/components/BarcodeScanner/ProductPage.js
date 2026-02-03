// ProductPage.js
import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';

const ProductPage = ({ product, cart, setCart, isAr, onBack }) => {
    const [added, setAdded] = useState(false);
    const history = useHistory();

    const handleAdd = () => {
        setCart(prev => {
            const exist = prev.find(i => i.sku === product.sku);
            if (exist) {
                return prev.map(i =>
                    i.sku === product.sku
                        ? { ...i, qty: i.qty + 1 }
                        : i
                );
            }
            return [
                ...prev,
                {
                    sku: product.sku,
                    name: product.name,
                    price: product.price.regularPrice.amount.value,
                    currency: product.price.regularPrice.amount.currency,
                    image: product.image.url,
                    qty: 1
                }
            ];
        });
        setAdded(true);
        setTimeout(() => setAdded(false), 1200);
    };

    return (
        <div style={styles.card}>
            {/* زر السلة مع عدد المنتجات */}
            <button
                style={styles.cartBtn}
                onClick={() => history.push('/CartView')}
            >
                🛒 {cart.reduce((sum, i) => sum + i.qty, 0)}
            </button>

            <h3>{product.name}</h3>
            <p>
                {product.price.regularPrice.amount.value}{' '}
                {product.price.regularPrice.amount.currency}
            </p>

            {added && <p style={styles.addedMsg}>✅ {isAr ? 'تمت الإضافة' : 'Added to cart'}</p>}

            <div style={styles.buttons}>
                <button style={styles.addBtn} onClick={handleAdd}>
                    {isAr ? 'إضافة للسلة' : 'Add to Cart'}
                </button>
                <button style={styles.backBtn} onClick={onBack}>
                    ⬅ {isAr ? 'رجوع' : 'Back'}
                </button>
            </div>
        </div>
    );
};

export default ProductPage;

const styles = {
    card: {
        maxWidth: 420,
        margin: '20px auto',
        padding: 16,
        borderRadius: 16,
        boxShadow: '0 8px 20px rgba(0,0,0,.1)',
        background: '#fff',
        textAlign: 'center',
        position: 'relative'
    },
    image: {
        width: '100%',
        height: 220,
        objectFit: 'contain',
        marginBottom: 12
    },
    cartBtn: {
        position: 'absolute',
        top: 16,
        right: 16,
        backgroundColor: '#000',
        color: '#fff',
        border: 'none',
        borderRadius: 20,
        padding: '8px 14px',
        cursor: 'pointer',
        fontWeight: 'bold'
    },
    addedMsg: {
        color: '#2e7d32',
        margin: '10px 0',
        fontWeight: 'bold'
    },
    buttons: {
        display: 'flex',
        gap: 10,
        justifyContent: 'center',
        marginTop: 12
    },
    addBtn: {
        flex: 1,
        padding: 10,
        backgroundColor: '#2e7d32',
        color: '#fff',
        border: 'none',
        borderRadius: 10,
        cursor: 'pointer'
    },
    backBtn: {
        flex: 1,
        padding: 10,
        backgroundColor: '#1976d2',
        color: '#fff',
        border: 'none',
        borderRadius: 10,
        cursor: 'pointer'
    }
};

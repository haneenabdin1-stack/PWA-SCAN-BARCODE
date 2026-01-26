import React, { useState } from 'react';
const ProductPage = ({ product, selectedLang }) => {
    const [cart, setCart] = useState([]);
    const [added, setAdded] = useState(false);
    const [showCart, setShowCart] = useState(false);

    const isAr = selectedLang === 'ar';

    const handleAddToCart = () => {
        setCart(prev => [...prev, product]);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    const viewCart = () => {
        setShowCart(true);
    };

    if (showCart) {
        const total = cart.reduce(
            (sum, item) => sum + item.price.regularPrice.amount.value,
            0
        );

        return (
            <div style={styles.card}>
                <h2 style={styles.cartTitle}>{isAr ? '🛒 السلة' : '🛒 Cart'}</h2>

                {cart.length === 0 ? (
                    <p style={styles.empty}>{isAr ? 'السلة فارغة' : 'Cart is empty'}</p>
                ) : (
                    <>
                        {cart.map((item, index) => (
                            <div key={index} style={styles.cartItem}>
                                <img
                                    src={item.image.url}
                                    alt={item.name}
                                    style={styles.cartImage}
                                />
                                <div style={{ flex: 1 }}>
                                    <p style={styles.cartName}>{item.name}</p>
                                    <small>
                                        {isAr ? 'السعر' : 'Price'}: {item.price.regularPrice.amount.value}{' '}
                                        {item.price.regularPrice.amount.currency}
                                    </small>
                                </div>
                            </div>
                        ))}

                        <div style={styles.cartTotal}>
                            {isAr ? 'الإجمالي' : 'Total'}: {total}
                        </div>
                    </>
                )}

                <button
                    onClick={() => setShowCart(false)}
                    style={styles.backBtn}
                >
                    {isAr ? '⬅️ الرجوع للمنتج' : '⬅️ Back to product'}
                </button>
            </div>
        );
    }

    if (!product) return <p>{isAr ? 'المنتج غير متوفر' : 'Product not available'}</p>;

    return (
        <div style={styles.card}>
            <img
                src={product.image.url}
                alt={product.name}
                style={styles.image}
            />

            <h2 style={styles.title}>{product.name}</h2>

            <p style={styles.price}>
                {product.price.regularPrice.amount.value}
                <span style={styles.currency}>
                    {product.price.regularPrice.amount.currency}
                </span>
            </p>

            <div
                style={styles.description}
                dangerouslySetInnerHTML={{ __html: product.description.html }}
            />

            <p
                style={{
                    ...styles.stock,
                    color: product.stock_status === 'IN_STOCK' ? '#2e7d32' : '#c62828'
                }}
            >
                {product.stock_status === 'IN_STOCK'
                    ? isAr ? 'متوفر' : 'In stock'
                    : isAr ? 'غير متوفر' : 'Out of stock'}
            </p>

            {added && (
                <div style={styles.successMsg}>
                    {isAr ? '✅ تمت الإضافة إلى السلة بنجاح' : '✅ Added to cart successfully'}
                </div>
            )}

            <div style={styles.buttons}>
                <button
                    onClick={handleAddToCart}
                    disabled={product.stock_status !== 'IN_STOCK'}
                    style={{
                        ...styles.addBtn,
                        opacity: product.stock_status !== 'IN_STOCK' ? 0.5 : 1
                    }}
                >
                    {isAr ? 'إضافة إلى السلة' : 'Add to Cart'}
                </button>

                <button
                    onClick={viewCart}
                    style={styles.viewBtn}
                >
                    {isAr ? 'عرض السلة' : 'View Cart'}
                </button>
            </div>
        </div>
    );
};

export default ProductPage;

const styles = {
    card: {
        maxWidth: '420px',
        margin: '20px auto',
        padding: '16px',
        borderRadius: '16px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
        background: '#fff',
        textAlign: 'center'
    },
    image: {
        width: '100%',
        maxHeight: '220px',
        objectFit: 'contain',
        marginBottom: '12px'
    },
    title: {
        fontSize: '18px',
        marginBottom: '8px'
    },
    price: {
        fontSize: '22px',
        fontWeight: 'bold',
        color: '#1976d2'
    },
    currency: {
        fontSize: '14px',
        marginLeft: '4px'
    },
    description: {
        fontSize: '14px',
        color: '#555',
        margin: '10px 0'
    },
    stock: {
        fontSize: '14px',
        marginBottom: '10px'
    },
    successMsg: {
        background: '#e8f5e9',
        color: '#2e7d32',
        padding: '8px',
        borderRadius: '8px',
        fontSize: '14px',
        marginBottom: '10px'
    },
    buttons: {
        display: 'flex',
        gap: '10px'
    },
    addBtn: {
        flex: 1,
        padding: '10px',
        background: '#2e7d32',
        color: '#fff',
        border: 'none',
        borderRadius: '10px',
        cursor: 'pointer'
    },
    viewBtn: {
        flex: 1,
        padding: '10px',
        background: '#1976d2',
        color: '#fff',
        border: 'none',
        borderRadius: '10px',
        cursor: 'pointer'
    },
    // -------- Cart styles --------
    cartTitle: {
        marginBottom: '12px'
    },
    empty: {
        textAlign: 'center',
        color: '#777'
    },
    cartItem: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '10px',
        borderBottom: '1px solid #eee',
        paddingBottom: '8px'
    },
    cartImage: {
        width: '50px',
        height: '50px',
        objectFit: 'contain',
        marginRight: '10px'
    },
    cartName: {
        margin: 0,
        fontSize: '14px'
    },
    cartTotal: {
        textAlign: 'right',
        fontWeight: 'bold',
        marginTop: '12px'
    },
    backBtn: {
        marginTop: '16px',
        width: '100%',
        padding: '12px',
        border: 'none',
        borderRadius: '10px',
        background: '#000',
        color: '#fff',
        cursor: 'pointer'
    }
};

import React from 'react';

const ProductCard = ({ product, isAr, added, onAddToCart, onViewCart }) => {
    if (!product) {
        return <p>{isAr ? 'المنتج غير متوفر' : 'Product not available'}</p>;
    }

    return (
        <div style={styles.card}>
            <img src={product.image.url} style={styles.image} />

            <h2>{product.name}</h2>

            <div style={styles.price}>
                {product.price.regularPrice.amount.value}{' '}
                {product.price.regularPrice.amount.currency}
            </div>

            <div style={styles.desc}>
                <h4>{isAr ? 'وصف المنتج' : 'Description'}</h4>
                <div
                    dangerouslySetInnerHTML={{
                        __html: product.description.html
                    }}
                />
            </div>

            {added && <div style={styles.success}>✅ {isAr ? 'تمت اضافه المنتج' : 'Added'}</div>}

            <div style={styles.buttons}>
                <button onClick={onAddToCart} style={styles.add}>
                    {isAr ? 'إضافة' : 'Add'}
                </button>
                <button onClick={onViewCart} style={styles.view}>
                    {isAr ? 'السلة' : 'Cart'}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;

const styles = {
    card: {
        maxWidth: 420,
        margin: '20px auto',
        padding: 16,
        borderRadius: 16,
        boxShadow: '0 8px 20px rgba(0,0,0,.1)',
        background: '#fff'
    },
    image: {
        width: '100%',
        height: 220,
        objectFit: 'contain'
    },
    price: {
        fontSize: 22,
        fontWeight: 'bold',
        margin: '10px 0'
    },
    desc: {
        fontSize: 14,
        color: '#555'
    },
    success: {
        background: '#e8f5e9',
        padding: 8,
        marginTop: 10
    },
    buttons: {
        display: 'flex',
        gap: 10,
        marginTop: 14
    },
    add: {
        flex: 1,
        padding: 12,
        background: '#2e7d32',
        color: '#fff',
        border: 0,
        borderRadius: 10
    },
    view: {
        flex: 1,
        padding: 12,
        background: '#1976d2',
        color: '#fff',
        border: 0,
        borderRadius: 10
    }
};

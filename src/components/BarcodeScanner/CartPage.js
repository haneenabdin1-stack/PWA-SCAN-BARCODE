import React from 'react';

const CartPage = ({ cartItems, onBack }) => {
    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>🛒 السلة</h2>

            {cartItems.length === 0 ? (
                <p style={styles.empty}>السلة فارغة</p>
            ) : (
                <>
                    {cartItems.map((item, index) => (
                        <div key={index} style={styles.item}>
                            <img
                                src={item.image}
                                alt={item.name}
                                style={styles.image}
                            />

                            <div style={styles.info}>
                                <p style={styles.name}>{item.name}</p>
                                <small>
                                    {item.qty} × {item.price}
                                </small>
                            </div>

                            <strong>
                                {item.qty * item.price}
                            </strong>
                        </div>
                    ))}

                    <div style={styles.total}>
                        الإجمالي: {total}
                    </div>
                </>
            )}

            <button onClick={onBack} style={styles.backBtn}>
                ⬅️ الرجوع للمسح
            </button>
        </div>
    );
};

export default CartPage;

const styles = {
    container: {
        maxWidth: '500px',
        margin: '0 auto',
        padding: '16px'
    },
    title: {
        textAlign: 'center',
        marginBottom: '16px'
    },
    empty: {
        textAlign: 'center',
        color: '#777'
    },
    item: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '10px 0',
        borderBottom: '1px solid #eee'
    },
    image: {
        width: '50px',
        height: '50px',
        objectFit: 'contain'
    },
    info: {
        flex: 1
    },
    name: {
        margin: 0,
        fontSize: '14px'
    },
    total: {
        textAlign: 'right',
        fontWeight: 'bold',
        marginTop: '12px',
        fontSize: '18px'
    },
    backBtn: {
        width: '100%',
        marginTop: '20px',
        padding: '10px',
        border: 'none',
        borderRadius: '10px',
        background: '#1976d2',
        color: '#fff',
        cursor: 'pointer'
    }
};

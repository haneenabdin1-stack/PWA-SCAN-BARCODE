import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';

const ProductPage = ({ product, cart, setCart, isAr, onBack }) => {
  const [added, setAdded] = useState(false);
  const history = useHistory();
  const regularPrice = product.price.regularPrice.amount.value;
  const currency = product.price.regularPrice.amount.currency;
  const currentDate = new Date();

  const special_price = product.special_price;
  const special_from_date = new Date(product.special_from_date);
  const special_to_date =new Date( product.special_to_date);

  const handleAdd = () => {
    setCart(prev => {
      const found = prev.find(i => i.sku === product.sku);
      if (found) return prev.map(i => i.sku === product.sku ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div style={styles.card}>
      <button style={styles.cartBtn} onClick={() => history.push('/CartView')}>
        🛒 {isAr ? 'عرض السلة ' : 'View Cart'} ({cart.reduce((sum,i)=>sum+i.qty,0)})
      </button>

      <img alt="logo" src="src/icons/venia_circle_144.png" />

      <h2 style={{ textAlign: 'center' }}>{product.name}</h2>
   <p style={styles.price}>
  {special_price && new Date(special_to_date) >= new Date() ? (
    <>
      <span style={styles.oldPrice}>
        {regularPrice} {currency}
      </span>
      <span style={styles.specialPrice}>
        {special_price} {currency}
      </span>
    </>
  ) : (
    <span>
      {regularPrice} {currency}
    </span>
  )}
</p>

      {added && <p style={styles.addedMsg}>✅ {isAr ? 'تمت الإضافة' : 'Added to cart'}</p>}

      <div style={styles.buttons}>
        <button style={styles.addBtn} onClick={handleAdd}>
          {isAr ? 'إضافة للسلة' : 'Add to Cart'}
        </button>
        <button style={styles.backBtn} onClick={onBack}>{isAr ? 'رجوع' : 'Back'}</button>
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
        background: '#fff',
        textAlign: 'center',
        position: 'relative'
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
        fontWeight: 600,
        fontSize: 14
    },

    price: {
    fontSize: 20,
    margin: '12px 0',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    textAlign:"center"
  },
  oldPrice: {
    textDecoration: 'line-through',
    color: '#000',  // اللون الأسود للسعر الأصلي
    fontSize: 16
  },
  specialPrice: {
    color: '#d32f2f', // اللون الأحمر للسعر الخاص
    fontWeight: 700
  },
    addedMsg: {
        color: '#2e7d32',
        margin: '10px 0',
        fontWeight: 600
    },

    buttons: {
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        marginTop: 16
    },

    addBtn: {
        padding: 14,
        backgroundColor: '#2e7d32',
        color: '#fff',
        border: 'none',
        borderRadius: 14,
        cursor: 'pointer',
        fontWeight: 600,
        fontSize: 16
    },

    backBtn: {
        padding: 12,
        backgroundColor: '#000',
        color: '#fff',
        border: 'none',
        borderRadius: 14,
        cursor: 'pointer',
        fontWeight: 600,
        fontSize: 15
    }
};

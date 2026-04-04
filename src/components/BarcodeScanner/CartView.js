import React, { useEffect, useState } from 'react';

const CartView = ({ cart, isAr, onUpdateQty, onRemove, onclearCart, onBack }) => {
  const [safeCart, setSafeCart] = useState([]);
  const [confirm, setConfirm] = useState({ open: false, type: null, sku: null });

  useEffect(() => {
    try {
      const filtered = cart.filter(
        item =>
          item?.sku &&
          item?.qty > 0 &&
          (item?.price?.regularPrice?.amount?.value || item?.special_price)
      );
      setSafeCart(filtered);
    } catch (err) {
      console.warn('Invalid cart detected, clearing state.');
      setSafeCart([]);
      onclearCart?.();
    }
  }, [cart, onclearCart]);

  const total = safeCart.reduce((sum, item) => {
    let price = item?.price?.regularPrice?.amount?.value || 0;
    if (item?.special_price && item?.special_to_date) {
      const specialTo = new Date(item.special_to_date);
      const today = new Date();
      if (today <= specialTo) price = item.special_price;
    }
    return sum + price * (item.qty || 0);
  }, 0);

  const handleConfirm = () => {
    if (confirm.type === 'remove') onRemove(confirm.sku);
    if (confirm.type === 'clear') onclearCart();
    setConfirm({ open: false, type: null, sku: null });
  };

  if (!safeCart.length) {
    return (
      <div style={styles.card}>
        <img alt="logo" src="src/icons/venia_circle_144.png" />
        <h2>🛒 {isAr ? 'السلة فارغة' : 'Cart is empty'}</h2>
        <button style={styles.back} onClick={onBack}>
          ⬅️ {isAr ? 'رجوع' : 'Back'}
        </button>
      </div>
    );
  }

  return (
    <div style={styles.card}>
      <h2>🛒 {isAr ? 'سلة مشترياتي' : 'My Cart'}</h2>

      {safeCart.map(item => {
        let priceValue = item?.price?.regularPrice?.amount?.value || 0;
        const currency = item?.price?.regularPrice?.amount?.currency || '';
        if (item?.special_price && item?.special_to_date) {
          const specialTo = new Date(item.special_to_date);
          if (new Date() <= specialTo) priceValue = item.special_price;
        }

        return (
          <div key={item.sku} style={styles.item}>
            <div style={styles.content}>
              <div style={styles.qty}>
                <button style={styles.dec} onClick={() => onUpdateQty(item.sku, -1)}>-</button>
                <span style={styles.num}>{item.qty || 0}</span>
                <button style={styles.inc} onClick={() => onUpdateQty(item.sku, 1)}>+</button>
              </div>

              <span style={{ fontSize: 16, padding: '0 15px', fontWeight: '900' }}>
                {priceValue} {currency}
              </span>

              <p>{item.name || 'No Name'}</p>
            </div>

            <button
              onClick={() =>
                setConfirm({ open: true, type: 'remove', sku: item.sku })
              }
            >
              ❌
            </button>
          </div>
        );
      })}

      <div style={styles.total}>
        {isAr ? 'الإجمالي' : 'Total'}: {total}
      </div>

      <button
        style={styles.delete}
        onClick={() => setConfirm({ open: true, type: 'clear', sku: null })}
      >
        {isAr ? 'تفريغ السلة' : 'Clear Cart'}
      </button>

      <button style={styles.back} onClick={onBack}>
        ⬅️ {isAr ? 'رجوع' : 'Back'}
      </button>

      <img alt="logo" src="src/icons/venia_circle_144.png" />

      {/* iOS Style Popup */}
      {confirm.open && (
        <div style={styles.overlay}>
          <div style={styles.iosPopup}>
            <h3 style={{ margin: 0, fontWeight: '600' }}>
              {confirm.type === 'clear'
                ? isAr ? 'تفريغ السلة؟' : 'Clear cart?'
                : isAr ? 'حذف المنتج؟' : 'Remove item?'}
            </h3>
            <p style={{ margin: '10px 0', color: '#555', fontSize: 14 }}>
              {isAr
                ? 'هل أنت متأكد من تنفيذ العملية؟'
                : 'Are you sure you want to continue?'}
            </p>

            <div style={styles.iosButtons}>
              <button
                style={styles.cancelBtn}
                onClick={() => setConfirm({ open: false })}
              >
                {isAr ? 'إلغاء' : 'Cancel'}
              </button>
              <button style={styles.confirmBtn} onClick={handleConfirm}>
                {isAr ? 'تأكيد' : 'Confirm'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartView;

const styles = {
  card: {
    maxWidth: 420,
    margin: '20px auto',
    padding: 16,
    background: '#fff',
    borderRadius: 16,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    borderBottom: '1px solid #eee',
    padding: '10px 0',
    justifyContent: 'space-around'
  },
  content: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    textAlign: 'center'
  },
  qty: { display: 'flex', gap: 10, alignItems: 'center' },
  dec: { backgroundColor: 'black', color: '#fff', padding: '5px', borderRadius: '16%' },
  inc: { backgroundColor: 'black', color: '#fff', padding: '5px 4px', borderRadius: '16%' },
  num: { padding: 14 },
  total: { fontSize: 18, fontWeight: 'bold', marginTop: 12 },
  back: { width: '100%', padding: 12, background: '#000', color: '#fff', border: 0, borderRadius: 10 },
  delete: { width: '100%', padding: 12, background: '#ff0000', color: '#fff', border: 0, borderRadius: 10 },

  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.25)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    animation: 'fadeIn 0.2s ease-in'
  },
  iosPopup: {
    background: '#fff',
    borderRadius: 15,
    width: 300,
    padding: 20,
    textAlign: 'center',
    transform: 'scale(0.8)',
    animation: 'scaleIn 0.2s forwards'
  },
  iosButtons: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: 20
  },
  cancelBtn: {
    flex: 1,
    marginRight: 10,
    padding: 12,
    borderRadius: 12,
    border: '1px solid #ccc',
    background: '#f9f9f9',
    color: '#555',
    fontWeight: 600
  },
  confirmBtn: {
    flex: 1,
    marginLeft: 10,
    padding: 12,
    borderRadius: 12,
    border: 'none',
    background: '#007aff',
    color: '#fff',
    fontWeight: 600
  },

  // Animations
  '@keyframes fadeIn': {
    from: { opacity: 0 },
    to: { opacity: 1 }
  },
  '@keyframes scaleIn': {
    from: { transform: 'scale(0.8)' },
    to: { transform: 'scale(1)' }
  }
};

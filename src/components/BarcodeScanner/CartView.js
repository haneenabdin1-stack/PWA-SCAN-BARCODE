import React, { useEffect, useState } from 'react';

const CartView = ({ cart, isAr, onUpdateQty, onRemove, onclearCart, onBack }) => {
  const [safeCart, setSafeCart] = useState([]);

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

    // استخدام special_price لو موجود وتاريخ اليوم أكبر من special_to_date
    if (item?.special_price && item?.special_to_date) {
      const specialTo = new Date(item.special_to_date);
      const today = new Date();
      if (today <= specialTo) {
        price = item.special_price;
      }
    }

    return sum + price * (item.qty || 0);
  }, 0);

  if (!safeCart.length) {
    return (
      <div style={styles.card}>
        <img alt="logo" src="src/icons/venia_circle_144.png" />

        <h2>🛒 {isAr ? 'السلة فارغة' : 'Cart is empty'}</h2>
        <button style={styles.back} onClick={onBack}>⬅️ {isAr ? 'رجوع' : 'Back'}</button>
      </div>
    );
  }

  return (
    <div style={styles.card}>

      <h2>🛒 {isAr ? 'سلة مشترياتي' : 'My Cart'}</h2>

      {safeCart.map(item => {
        let priceValue = item?.price?.regularPrice?.amount?.value || 0;
        const currency = item?.price?.regularPrice?.amount?.currency || '';

        // استخدام special_price لو موجود وتاريخ اليوم أكبر من special_to_date
        if (item?.special_price && item?.special_to_date) {
          const specialTo = new Date(item.special_to_date);
          const today = new Date();
          if (today <= specialTo) {
            priceValue = item.special_price;
          }
        }

        return (
        <div key={item.sku} style={{ ...styles.item, maxHeight: '70vh', overflowY: 'auto' }}>
            <div style={styles.content}>
            <div style={styles.qty}>
                <button style={styles.dec} onClick={() => onUpdateQty(item.sku, -1)}>-</button>
                <span  style={styles.num}>{item.qty || 0}</span>
                <button style={styles.inc} onClick={() => onUpdateQty(item.sku, 1)}>+</button>
              </div>
            <span style={{fontSize:16,padding:'0 15px',fontWeight:'900'}} >{priceValue} {currency}</span>

              <p>{item.name || 'No Name'}</p>
              
            </div>
            <button onClick={() => onRemove(item.sku)}>❌</button>

          </div>
        );
      })}
      <div style={styles.total}>{isAr ? 'الإجمالي' : 'Total'}: {total}</div>
      <button style={styles.delete} onClick={onclearCart}>{isAr ? 'تفريغ السلة' : 'Clear Cart'}</button>
      <button style={styles.back} onClick={onBack}>⬅️ {isAr ? 'رجوع' : 'Back'}</button>
                                      <img alt="logo" src="src/icons/venia_circle_144.png" />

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
  item:{display:'flex',alignItems:'center',borderBottom:'1px solid #eee',padding:'10px 0',justifyContent:'space-around'},
  content:{display:'flex',justifyContent:'space-around',alignItems:'center',textAlign:'center'},
  qty:{display:'flex',gap:10,alignItems:'center'},
  dec:{backgroundColor:'black',color:'#fff',padding:'5px',borderRadius:'16%',fontSize:14},
  inc:{backgroundColor:'black',color:'#fff',padding:'5px 4px',borderRadius:'16%',fontSize:14},
  num:{padding:14},
  total:{fontSize:18,fontWeight:'bold',textAlign:'right',marginTop:12},
  back:{width:'100%',padding:12,marginTop:16,background:'#000',color:'#fff',border:0,borderRadius:10},
  delete:{width:'100%',padding:12,marginTop:16,background:'#ff0000',color:'#fff',border:0,borderRadius:10}
};

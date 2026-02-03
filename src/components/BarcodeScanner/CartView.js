import React from 'react';

const CartView = ({ cart, isAr, onBack, onUpdateQty, onRemove ,onclearCart }) => {
    const total = cart.reduce((sum,i)=>sum+i.price*i.qty,0);

    return (
        <div style={styles.card}>
            <h2>🛒 {isAr?'السلة':'Cart'}</h2>
            {cart.map(item=>(
                <div key={item.sku} style={styles.item}>
                    <div style={styles.content}>
                        <div style={styles.qty}>
                            <button style={styles.dec} onClick={()=>onUpdateQty(item.sku,-1)}>-</button>
                            <span style={styles.num}>{item.qty}</span>
                            <button style={styles.inc} onClick={()=>onUpdateQty(item.sku,1)}>+</button>
                        </div>
                        <span style={{fontSize:16,padding:'0 15px',fontWeight:'900'}}>{item.price} {item.currency}</span>
                        <p style={{padding:'0 0 0 15px'}}>{item.name}</p>
                    </div>
                    <button onClick={()=>onRemove(item.sku)}>❌</button>
                </div>
            ))}
            <div style={styles.total}>{isAr?'الإجمالي':'Total'}: {total}</div>
            <button onClick={onclearCart} style={styles.delete}>{isAr?'تفريغ السلة':'Clear Cart'}</button>
            <button onClick={onBack} style={styles.back}>⬅️ {isAr?'رجوع':'Back'}</button>
            <img alt="logo" style={{ marginTop: '50px' }} src ="src/icons/venia_circle_144.png"></img>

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
    borderRadius: 16,   // <-- added missing comma
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
},
    item:{display:'flex',alignItems:'center',borderBottom:'1px solid #eee',padding:'10px 0',justifyContent:'space-around'},
    image:{width:50,height:50,objectFit:'contain',marginRight:10},
    content:{display:'flex',justifyContent:'space-around',alignItems:'baseline',textAlign:'center'},
    qty:{display:'flex',gap:10,alignItems:'center'},
    dec:{backgroundColor:'black',color:'#fff',padding:'5px',borderRadius:'16%',fontSize:14},
    inc:{backgroundColor:'black',color:'#fff',padding:'5px 4px',borderRadius:'16%',fontSize:14},
    num:{padding:14},
    total:{fontSize:18,fontWeight:'bold',textAlign:'right',marginTop:12},
    back:{width:'100%',padding:12,marginTop:16,background:'#000',color:'#fff',border:0,borderRadius:10},
    delete:{width:'100%',padding:12,marginTop:16,background:'#ff0000',color:'#fff',border:0,borderRadius:10}
};

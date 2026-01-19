import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { ADD_TO_CART } from './mutations'; // إذا أردت سلة حقيقية، أضف هذا

const ProductPage = ({ product }) => {
    const [cart, setCart] = useState([]); // سلة بسيطة محلية
    // const [addToCart, { loading }] = useMutation(ADD_TO_CART); // للسلة الحقيقية

    const handleAddToCart = () => {
        setCart([...cart, product]);
        alert('تم إضافة المنتج إلى السلة!');
    };

    const viewCart = () => {
        alert('السلة: ' + cart.map(item => item.name).join(', '));
    };

    if (!product) return <p>المنتج غير متوفر</p>;

    return (
        <div>
            <h2>{product.name}</h2>
            <img src={product.image.url} alt={product.name} style={{ width: '200px' }} />
            <p>السعر: {product.price.regularPrice.amount.value} {product.price.regularPrice.amount.currency}</p>
            <div dangerouslySetInnerHTML={{ __html: product.description.html }} />
            <p>الحالة: {product.stock_status === 'IN_STOCK' ? 'متوفر' : 'غير متوفر'}</p>
            <button onClick={handleAddToCart} disabled={product.stock_status !== 'IN_STOCK'}>
                إضافة إلى السلة
            </button>
            <button onClick={viewCart}>عرض السلة</button>
        </div>
    );
};

export default ProductPage;

// components/App/app.js
import React, { useState, useEffect } from 'react';
import { Route, Switch } from 'react-router-dom';

import BarcodeScanner from '../BarcodeScanner/BarcodeScanner';
import CartView from '../BarcodeScanner/CartView';
import { ApolloProvider } from '@apollo/client';
import client from '../../apolloClient';

const App = () => {
    // حالة السلة
    const [cart, setCart] = useState(() => {
        const saved = localStorage.getItem('local_cart');
        return saved ? JSON.parse(saved) : [];
    });

    // حالة اللغة
    const [selectedLang, setSelectedLang] = useState(() => {
        return localStorage.getItem('selectedLang') || 'ar';
    });

    const isAr = selectedLang === 'ar';

    // حفظ السلة في localStorage
    useEffect(() => {
        localStorage.setItem('local_cart', JSON.stringify(cart));
    }, [cart]);

    // حفظ اللغة في localStorage
    useEffect(() => {
        localStorage.setItem('selectedLang', selectedLang);
    }, [selectedLang]);

    // تحديث الكمية
    const updateQty = (sku, diff) => {
        setCart(prev =>
            prev.map(i =>
                i.sku === sku ? { ...i, qty: Math.max(1, i.qty + diff) } : i
            )
        );
    };

    // حذف عنصر من السلة
    const removeItem = sku => setCart(prev => prev.filter(i => i.sku !== sku));

    // مسح السلة كلها
    const clearCart = () => setCart([]);

    return (
        <ApolloProvider client={client}>
            <Switch>
                <Route
                    exact
                    path="/"
                    render={props => (
                        <BarcodeScanner
                            {...props}
                            cart={cart}
                            setCart={setCart}
                            isAr={isAr}
                            selectedLang={selectedLang}
                            setSelectedLang={setSelectedLang}
                        />
                    )}
                />
                <Route
                    exact
                    path="/CartView"
                    render={props => (
                        <CartView
                            {...props}
                            cart={cart}
                            isAr={isAr}
                            onUpdateQty={updateQty}
                            onRemove={removeItem}
                            onclearCart={clearCart}
                            onBack={() => props.history.push('/')}
                        />
                    )}
                />
                <Route render={() => <h1>{isAr ? 'صفحة غير موجودة' : 'Page not found'}</h1>} />
            </Switch>
        </ApolloProvider>
    );
};

export default App;

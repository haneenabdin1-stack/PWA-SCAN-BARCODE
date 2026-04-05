import React, { useState, useEffect } from 'react';
import { Route, Switch } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import client from '../../apolloClient';

import BarcodeScanner from '../BarcodeScanner/BarcodeScanner';
import CartView from '../BarcodeScanner/CartView';
import OffersPage from '../BarcodeScanner/OffersPage';

const App = () => {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('local_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedLang, setSelectedLang] = useState(() => localStorage.getItem('selectedLang') || 'ar');
  const isAr = selectedLang === 'ar';

  useEffect(() => localStorage.setItem('local_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('selectedLang', selectedLang), [selectedLang]);

  const updateQty = (sku, diff) => setCart(prev => prev.map(i => i.sku === sku ? { ...i, qty: Math.max(1, i.qty+diff) } : i));
  const removeItem = sku => setCart(prev => prev.filter(i => i.sku !== sku));
  const clearCart = () => setCart([]);

  return (
    <ApolloProvider client={client}>
      <Switch>
        <Route exact path="/" render={props => (
          <BarcodeScanner
            {...props}
            cart={cart}
            setCart={setCart}
            isAr={isAr}
            selectedLang={selectedLang}
            setSelectedLang={setSelectedLang}
          />
        )}/>
        <Route exact path="/CartView" render={props => (
          <CartView
            {...props}
            cart={cart}
            isAr={isAr}
            onUpdateQty={updateQty}
            onRemove={removeItem}
            onclearCart={clearCart}
            onBack={() => props.history.push('/')}
          />
        )}/>


        {/* الخطوة الجديدة: إضافة صفحة العروض */}
        <Route exact path="/offers" render={props => (
          <OffersPage 
            {...props} 
            isAr={isAr} 
          />
        )}/>

        <Route render={() => <h1>{isAr ? 'صفحة غير موجودة' : 'Page not found'}</h1>} />
      </Switch>
    </ApolloProvider>
  );
};

export default App;

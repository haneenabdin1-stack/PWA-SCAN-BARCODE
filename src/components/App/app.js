// components/App/app.js
import React from 'react';
import { Route, Switch } from 'react-router-dom';

import BarcodeScanner from '../BarcodeScanner/BarcodeScanner';
import { ApolloProvider } from '@apollo/client';
import client from '../../apolloClient'; // استيراد Apollo Client الذي أنشأناه

const App = () => {
    return (
        <ApolloProvider client={client}>
            <Switch>
                <Route path="/" component={BarcodeScanner} exact />
                <Route render={() => <h1>صفحة غير موجودة</h1>} />
            </Switch>
        </ApolloProvider>
    );
};

export default App;

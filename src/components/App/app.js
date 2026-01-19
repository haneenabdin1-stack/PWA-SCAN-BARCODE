import React from 'react';
import { Route, Switch } from 'react-router-dom';

import BarcodeScanner from '../BarcodeScanner/BarcodeScanner';





const App = () => {
    return (
        <Switch>
            <Route path="/" component={BarcodeScanner} exact />
            <Route render={() => <h1>صفحة غير موجودة</h1>} />
        </Switch>
    );
};

export default App;


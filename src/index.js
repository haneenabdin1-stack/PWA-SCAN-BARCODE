import React from 'react';
import { render } from 'react-dom';
import store from './store';
import './index.css';
import Adapter from '@magento/venia-ui/lib/components/Adapter';
import App from './components/App/app'; // استيراد App مع Routes
import { registerSW } from './registerSW';

const isServer = !globalThis.document;
const origin = isServer ? process.env.MAGENTO_BACKEND_URL : globalThis.location.origin;
const styles = new Set();

const tree = (
    <Adapter origin={origin} store={store} styles={styles}>
        <App />
    </Adapter>
);

if (isServer) {
    import('react-dom/server').then(({ default: ReactDOMServer }) => {
        console.log(ReactDOMServer.renderToString(tree));
    });
} else {
    render(tree, document.getElementById('root'));
    registerSW();

    globalThis.addEventListener('online', () => {
        store.dispatch({ type: 'SET_ONLINE' });
    });
    globalThis.addEventListener('offline', () => {
        store.dispatch({ type: 'SET_OFFLINE' });
    });
}

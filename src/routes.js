import BarcodeScanner from './components/BarcodeScanner/BarcodeScanner';

const routes = [
    {
        path: '/scan',
        exact: true,
        component: BarcodeScanner
    }
];

export default routes;

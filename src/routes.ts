import { createBrowserRouter } from 'react-router';
import Root from './components/Root';
import Splash from './components/Splash';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import RestaurantListing from './components/RestaurantListing';
import RestaurantMenu from './components/RestaurantMenu';
import Cart from './components/Cart';
import Transfer from './components/Transfer';
import Courier from './components/Courier';
import Tracking from './components/Tracking';
import Profile from './components/Profile';
import Wallet from './components/Wallet';
import Orders from './components/Orders';
import SearchPage from './components/SearchPage';
import Market from './components/Market';
import Pharmacy from './components/Pharmacy';
import AddressSelection from './components/AddressSelection';
import CourierChat from './components/CourierChat';
import TransferConfirmation from './components/TransferConfirmation';

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            { index: true, Component: Splash },
            { path: 'login', Component: Login },
            { path: 'dashboard', Component: Dashboard },
            { path: 'restaurants', Component: RestaurantListing },
            { path: 'restaurant/:id', Component: RestaurantMenu },
            { path: 'cart', Component: Cart },
            { path: 'transfer', Component: Transfer },
            { path: 'courier', Component: Courier },
            { path: 'tracking', Component: Tracking },
            { path: 'profile', Component: Profile },
            { path: 'wallet', Component: Wallet },
            { path: 'orders', Component: Orders },
            { path: 'search', Component: SearchPage },
            { path: 'market', Component: Market },
            { path: 'pharmacy', Component: Pharmacy },
            { path: 'address', Component: AddressSelection },
            { path: 'courier-chat', Component: CourierChat },
            { path: 'transfer-confirmation', Component: TransferConfirmation },
        ],
    },
]);
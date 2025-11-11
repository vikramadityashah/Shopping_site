import { Routes } from '@angular/router';
import { ProductView } from './component/product-view/product-view';
import { ProductDetails } from './component/product-details/product-details';
import { CartPage } from './component/cart-page/cart-page';
import { OrderPage } from './component/order-page/order-page';

export const routes: Routes = [
    {
        path : '',
        component : ProductView,   
    },
    {
        path : 'product-details/:productid',
        component : ProductDetails
    },
    {
        path : 'cartpage',
        component : CartPage
    },
    {
        path : 'orderpage',
        component : OrderPage
    }
];

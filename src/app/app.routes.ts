import { Routes } from '@angular/router';
import { Customer } from './component/customer/customer';
import { Item } from './component/item/item';
import { Order } from './component/order/order';

export const routes: Routes = [
    { path: '', component: Customer },
    { path: 'customer', component: Customer },
    { path: 'item', component: Item },
    { path: 'order', component: Order},
];

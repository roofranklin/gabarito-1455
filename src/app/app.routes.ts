import { Routes } from '@angular/router';
import { AboutComponent } from './components/about/about.component';
import { ProductListComponent } from './components/product-list/product-list.component';

export const routes: Routes = [
    { path: '', component: ProductListComponent },
    { path: 'sobre', component: AboutComponent }
];

import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { ProductsComponent } from './components/products/products';
import { CategoryList } from './components/home/category-list/category-list';
export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'categories', component: CategoryList },
  { path: 'products', component: ProductsComponent },

];

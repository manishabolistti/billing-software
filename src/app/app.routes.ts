import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Signup } from './signup/signup';
import { Login } from './login/login';
import { Stock } from './stock/stock';
import { Usersetting } from './usersetting/usersetting';

export const routes: Routes = [
    { path: '', component: Home },         // Default route
  { path: 'home', component: Home },     // Optional alias
  { path: 'signup', component: Signup },
  { path: 'login', component: Login },
  { path: 'stock', component: Stock },
  { path: 'settings', component: Usersetting },
  { path: '**', redirectTo: 'Login' }  // Wildcard route for a 404 page

];

import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { Services } from './services/services';
import { products, ProductsComponent } from './products/products';
import { Contact } from './contact/contact';
import { BookingComponent} from './booking/booking';
import { Addtocart} from './addtocart/addtocart';


export const routes: Routes = [
  
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  
  { path: 'home', component: HomeComponent },
  { path: 'services', component: Services },
  { path: 'products', component: ProductsComponent},
  { path: 'contact', component: Contact },
  { path: 'booking', component: BookingComponent },
  { path: 'add-to-cart', component: Addtocart }, 
  { path: '**', redirectTo: 'home' }
];
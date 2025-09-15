import { CustomerImagesComponentComponent } from './customer-images-component/customer-images-component.component';
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', component: CustomerImagesComponentComponent }, 
  { path: '**', redirectTo: '' } 
];

import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CollectionsListComponent } from './pages/collections-list/collections-list.component';
import { CollectionDetailComponent } from './pages/collection-detail/collection-detail.component';
import { GarlandsListComponent } from './pages/garlands-list/garlands-list.component';
import { GarlandDetailComponent } from './pages/garland-detail/garland-detail.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'collections', component: CollectionsListComponent },
  { path: 'collections/:name', component: CollectionDetailComponent },
  { path: 'garlands', component: GarlandsListComponent },
  { path: 'garlands/:productCode', component: GarlandDetailComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' }
];

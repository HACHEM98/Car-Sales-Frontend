import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'cars',
    children: [
      {
        path: '',
        loadComponent: () => import('./features/cars/car-list/car-list.component').then(m => m.CarListComponent)
      },
      {
        path: ':id',
        loadComponent: () => import('./features/cars/car-detail/car-detail.component').then(m => m.CarDetailComponent)
      }
    ]
  },
  {
    path: 'favorites',
    canActivate: [AuthGuard],
    loadComponent: () => import('./features/favorites/favorites.component').then(m => m.FavoritesComponent)
  },
  {
    path: 'profile',
    canActivate: [AuthGuard],
    loadComponent: () => import('./features/profile/profile.component').then(m => m.ProfileComponent)
  },
  {
    path: 'purchase-requests',
    canActivate: [AuthGuard],
    loadComponent: () => import('./features/purchase-requests/purchase-requests.component').then(m => m.PurchaseRequestsComponent)
  },
  {
    path: 'dealer',
    canActivate: [RoleGuard],
    data: { roles: ['DEALER'] },
    children: [
      {
        path: 'listings',
        loadComponent: () => import('./features/dealer/dealer-listings/dealer-listings.component').then(m => m.DealerListingsComponent)
      },
      {
        path: 'listings/new',
        loadComponent: () => import('./features/dealer/car-form/car-form.component').then(m => m.CarFormComponent)
      },
      {
        path: 'listings/:id/edit',
        loadComponent: () => import('./features/dealer/car-form/car-form.component').then(m => m.CarFormComponent)
      }
    ]
  },
  {
    path: 'admin',
    canActivate: [RoleGuard],
    data: { roles: ['ADMIN'] },
    loadComponent: () => import('./features/admin/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];

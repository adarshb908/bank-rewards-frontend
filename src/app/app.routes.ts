import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
    },
    {
        path: 'login',
        loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
    },
    {
        path: 'customers',
        loadComponent: () => import('./pages/customers/customers.component').then(m => m.CustomersComponent)
    },
    {
        path: 'credit-cards',
        loadComponent: () => import('./pages/credit-cards/credit-cards.component').then(m => m.CreditCardsComponent)
    },
    {
        path: 'transactions',
        loadComponent: () => import('./pages/transactions/transactions.component').then(m => m.TransactionsComponent)
    },
    {
        path: 'catalog',
        loadComponent: () => import('./pages/catalog/catalog.component').then(m => m.CatalogComponent)
    },
    {
        path: 'rewards',
        redirectTo: 'transactions',
        pathMatch: 'full'
    },
    {
        path: '**',
        redirectTo: ''
    }
];

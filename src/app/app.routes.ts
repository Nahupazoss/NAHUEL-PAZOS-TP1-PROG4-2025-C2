import { Routes } from '@angular/router';
import { estaLogueadoGuard } from './guards/esta-logueado-guard';
import { noEstaLogueadoGuard } from './guards/noesta-logueado-guard';

export const routes: Routes = 
[
    {
        path : 'register',
        loadComponent : () => import('./components/register/register').then(m => m.Register)
    },
    {
        path : 'login',
        loadComponent : () => import('./components/login/login').then(m => m.Login)
    },
    {
        path : 'bienvenida',
        loadComponent : () => import('./components/bienvenida/bienvenida').then(m => m.Bienvenida)
    },
    {
        path : 'home',
        loadComponent : () => import('./components/home/home').then(m => m.Home),
    },
    {
        path : 'quiensoy',
        loadComponent : () => import('./components/quiensoy/quiensoy').then(m => m.Quiensoy)
    },
    {
        path : 'comojugar',
        loadComponent : () => import('./components/comojugar/comojugar').then(m => m.Comojugar)
    },
    {
        path: '',
        loadComponent : () => import('./components/bienvenida/bienvenida').then(m => m.Bienvenida)
    },
    {
        path: '**',
        loadComponent: () => import('./components/error/error').then(m => m.Error)
    },




];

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
        loadComponent : () => import('./components/login/login').then(m => m.Login),
        canActivate : [noEstaLogueadoGuard]
    },
    {
        path : 'bienvenida',
        loadComponent : () => import('./components/bienvenida/bienvenida').then(m => m.Bienvenida)
    },
    {
        path : 'home',
        loadComponent : () => import('./components/home/home').then(m => m.Home),
        canActivate : [estaLogueadoGuard],
    },
    {
        path : 'quiensoy',
        loadComponent : () => import('./components/quiensoy/quiensoy').then(m => m.Quiensoy)
    },
    {
        path : 'comojugar',
        loadComponent : () => import('./components/comojugar/comojugar').then(m => m.Comojugar),
        canActivate : [estaLogueadoGuard],
    },
    {
        path: 'stats',
        loadComponent: () =>
        import('./components/stats/stats').then(m => m.Stats),
    },
    {
        path: 'games',
        loadChildren: () =>
        import('./components/games.routes').then(m => m.gameRoutes)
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

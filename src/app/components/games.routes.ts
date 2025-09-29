import { Routes } from '@angular/router';


export const gameRoutes : Routes = 
[
    {
        path : "ahorcado",
        loadComponent : () => import("./ahorcado/ahorcado").then((m) => m.Ahorcado)
    },
    {
        path : "mayor-menor",
        loadComponent : () => import("./mayor-menor/mayor-menor").then((m) => m.MayorMenor)
    },
    {
        path : "preguntados",
        loadComponent : () => import("./preguntados/preguntados").then((m) => m.Preguntados)
    },
    {
        path : "buscaminas",
        loadComponent : () => import("./buscaminas/buscaminas").then((m) => m.Buscaminas)
    },
    {
        path : "quepais",
        loadComponent : () => import("./quepais/quepais").then((m) => m.Quepais)
    },
];

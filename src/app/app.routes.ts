import { Routes } from '@angular/router';
import { App } from './app';
import { Hello } from './features/hello/hello';
import { Home } from './features/home/home';

export const routes: Routes = [
    { 
        path: '', component: Hello
    },
    //Agregar rutas
    {
        path: 'home', component: Home
    },
    {
        path: '**', redirectTo: ''
    },
];

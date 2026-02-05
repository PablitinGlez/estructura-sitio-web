import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { ElementosSitioComponent } from './pages/elementos-sitio/elementos-sitio.component';
import { MenuComponent } from './pages/menu/menu.component';
import { BreadcrumComponent } from './component/shared/breadcrum/breadcrum.component';
import { BreadcrumbsTypesComponent } from './pages/breadcrumbs/breadcrumbs-types/breadcrumbs-types.component';
import { MapaSitioComponent } from './pages/mapa-sitio/mapa-sitio.component';
import { Error404Component } from './pages/error-404/error-404.component';


import { BusquedaComponent } from './pages/busqueda/busqueda';
import { SetupInicialComponent } from './pages/setup-inicial/setup-inicial.component';
import { PaintComponent } from './pages/paint/paint.component';
import { TerminalComponent } from './pages/terminal/terminal.component';

export const routes: Routes = [
    {
        path: '',
        component: SetupInicialComponent,
        pathMatch: 'full'
    },
    {
        path: 'inicio',
        component: InicioComponent
    },
    {
        path: 'paint',
        component: PaintComponent
    },
    {
        path: 'terminal',
        component: TerminalComponent
    },
    {
        path: 'elementos',
        component: ElementosSitioComponent
    },
    {
        path: 'menu',
        component: MenuComponent
    },
    {
        path: 'breadcrumbs',
        component: BreadcrumbsTypesComponent
    },
    {
        path: 'mapa-sitio',
        component: MapaSitioComponent
    },
    {
        path: 'busqueda',
        component: BusquedaComponent
    },
    {
        path: '**',
        component: Error404Component
    }
];



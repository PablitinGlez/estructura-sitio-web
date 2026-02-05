import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface SitemapNode {
  title: string;
  path?: string;
  colorClass: string; // 'blue', 'red', 'orange', 'yellow'
  children?: SitemapNode[];
}

@Component({
  selector: 'app-mapa-sitio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './mapa-sitio.component.html',
  styleUrl: './mapa-sitio.component.css'
})
export class MapaSitioComponent {

  sitemapData: SitemapNode = {
    title: 'Inicio',
    path: '/',
    colorClass: 'level-1', // Blue
    children: [
      {
        title: 'Elementos HTML',
        path: '/elementos',
        colorClass: 'level-2', // Red
      },
      {
        title: 'Menús',
        path: '/menu',
        colorClass: 'level-2', // Red
      },
      {
        title: 'Breadcrumbs',
        path: '/breadcrumbs',
        colorClass: 'level-2', // Red
        children: [
          { title: 'Tipos', colorClass: 'level-3' },
          { title: 'Reglas', colorClass: 'level-3' },
          { title: 'Beneficios', colorClass: 'level-3' },
          { title: 'Errores', colorClass: 'level-3' }
        ]
      },
      {
        title: 'Búsqueda',
        path: '/busqueda',
        colorClass: 'level-2', // Red
      },
      {
        title: 'Mapa del Sitio',
        path: '/mapa-sitio',
        colorClass: 'level-2', // Red
      }
    ]
  };
}

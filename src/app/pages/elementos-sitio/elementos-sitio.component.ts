import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SiteElement {
  id: string;
  name: string;
  description: string;
  iconPath: string; // Changed from icon (emoji) to iconPath (png)
  color: string;
}

@Component({
  selector: 'app-elementos-sitio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './elementos-sitio.component.html',
  styleUrl: './elementos-sitio.component.css'
})
export class ElementosSitioComponent {

  selectedElement: SiteElement | null = null;

  elements: SiteElement[] = [
    {
      id: 'header',
      name: 'Cabecera (Header)',
      description: 'La parte superior del sitio. Contiene el logotipo, menú de navegación y a veces una barra de búsqueda. Es lo primero que ve el usuario.',
      iconPath: 'assets/iconos-w/ic15.png', // Globe Icon
      color: '#ef4444'
    },
    {
      id: 'body',
      name: 'Cuerpo (Body)',
      description: 'El contenedor principal donde vive el contenido: artículos, productos, imágenes. Es la "carne" del sándwich web.',
      iconPath: 'assets/iconos-w/ic5.png', // Notepad Icon
      color: '#3b82f6'
    },
    {
      id: 'footer',
      name: 'Pie de Página (Footer)',
      description: 'El final de la página. Aquí van los derechos de autor, enlaces legales, mapa del sitio y redes sociales.',
      iconPath: 'assets/iconos-w/ic8.png', // Computers/Network Icon
      color: '#eab308'
    }
  ];

  selectElement(id: string) {
    this.selectedElement = this.elements.find(el => el.id === id) || null;
  }
}

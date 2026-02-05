import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbCardComponent } from '../../../component/breadcrumb-card/breadcrumb-card.component';

@Component({
  selector: 'app-breadcrumbs-types',
  standalone: true,
  imports: [CommonModule, BreadcrumbCardComponent],
  templateUrl: './breadcrumbs-types.component.html',
  styleUrl: './breadcrumbs-types.component.css'
})
export class BreadcrumbsTypesComponent {
  breadcrumbTypes = [
    {
      title: 'Basados en Jerarquía',
      description: 'Muestra la estructura fija del sitio web, como carpetas organizadas. No cambia según cómo llegaste.',
      imageSrc: 'assets/images/bread1.png',
      actionText: 'Ver ejemplo'
    },
    {
      title: 'Basados en Ruta',
      description: 'Muestra tu historial de navegación personal. Cambia según el camino único que tomaste para llegar a la página actual.',
      imageSrc: 'assets/images/bread2.png',
      actionText: 'Ver ejemplo'
    },
    {
      title: 'Basados en Atributos',
      description: 'Muestra los filtros o características que seleccionaste. Representa tus decisiones de búsqueda.',
      imageSrc: 'assets/images/bread3.png',
      actionText: 'Ver ejemplo'
    }
  ];
  // Demo Interactivo State
  currentPath: string[] = ['Inicio'];

  // Simulación de sistema de archivos
  fileStructure: any = {
    'Inicio': ['Productos', 'Servicios', 'Nosotros', 'Contacto'],
    'Productos': ['Electrónica', 'Ropa', 'Hogar', 'Deportes'],
    'Electrónica': ['Laptops', 'Teléfonos', 'Cámaras', 'Accesorios'],
    'Laptops': ['Gaming', 'Ultrabooks', 'MacBook', 'Workstations'],
    'Ropa': ['Hombres', 'Mujeres', 'Niños'],
    'Servicios': ['Consultoría', 'Soporte', 'Desarrollo'],
    'Consultoría': ['Estratégica', 'Tecnológica']
  };

  // Getter para obtener las carpetas del nivel actual
  get currentFolders(): string[] {
    const currentFolder = this.currentPath[this.currentPath.length - 1];
    return this.fileStructure[currentFolder] || [];
  }

  // Navegar hacia adelante (entrar a carpeta)
  enterFolder(folder: string) {
    this.currentPath.push(folder);
  }

  // Navegar hacia atrás (clic en breadcrumb)
  // Navegar hacia atrás (clic en breadcrumb)
  navigate(index: number) {
    this.currentPath = this.currentPath.slice(0, index + 1);
  }

  // --- Vista de Explorador (Sidebar) ---
  currentSection: 'intro' | 'types' | 'rules' = 'intro';

  setSection(section: 'intro' | 'types' | 'rules') {
    this.currentSection = section;
  }
}

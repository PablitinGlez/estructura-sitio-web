import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {

  step: number = 1;
  progress: number = 0;
  installStatus: string = "Esperando...";

  components = [
    { name: 'Fundamentos HTML', selected: true, file: 'html_base.dll' },
    { name: 'Sistemas de Navegación', selected: true, file: 'nav_sys.exe' },
    { name: 'Migas de Pan (Breadcrumbs)', selected: true, file: 'breadcrumbs.lib' },
    { name: 'Arquitectura (Sitemap)', selected: true, file: 'sitemap_tree.obj' },
    { name: 'Estilo Visual (CSS)', selected: true, file: 'retro_theme.css' }
  ];

  constructor(private router: Router) { }

  next() {
    if (this.step === 1) {
      this.step++;
    } else if (this.step === 2) {
      this.step++;
      this.startSimulation();
    } else if (this.step === 3 && this.progress >= 100) {
      this.finish();
    }
  }

  startSimulation() {
    this.progress = 0;
    const interval = setInterval(() => {
      this.progress += Math.floor(Math.random() * 10) + 5;

      // Update status text randomly based on selected components
      if (this.progress < 100) {
        const randomComp = this.components[Math.floor(Math.random() * this.components.length)];
        this.installStatus = `Copiando ${randomComp.file}...`;
      }

      if (this.progress >= 100) {
        this.progress = 100;
        this.installStatus = "Instalación completada correctamente.";
        clearInterval(interval);
      }
    }, 500);
  }

  back() {
    if (this.step > 1 && this.progress === 0) { // Prevent back during install
      this.step--;
    }
  }

  finish() {
    this.router.navigate(['/elementos']);
  }

}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-setup-inicial',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './setup-inicial.component.html',
  styleUrl: './setup-inicial.component.css'
})
export class SetupInicialComponent {

  // Desktop Icons Configuration
  icons = [
    { name: 'Inicio (Setup)', icon: 'assets/iconos-w/ic1.png', route: '/inicio' },
    { name: 'Mi PC (Elementos)', icon: 'assets/iconos-w/ic2.png', route: '/elementos' },
    { name: 'Paint', icon: 'assets/iconos-w/ic26.png', route: '/paint' },
    { name: 'Terminal', icon: 'assets/iconos-w/ic27.png', route: '/terminal' },
    { name: 'Internet (Menú)', icon: 'assets/iconos-w/ic28.png', route: '/menu' },
    { name: 'Papelera', icon: 'assets/iconos-w/ic4.png', route: null } // No route for now
  ];

  constructor(private router: Router) { }

  openApp(route: string | null) {
    if (route) {
      this.router.navigate([route]);
    } else {
      alert("La papelera está vacía.");
    }
  }

}

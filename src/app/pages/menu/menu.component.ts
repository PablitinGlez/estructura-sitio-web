import { Component } from '@angular/core';

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
  // Estado para el demo interactivo
  isSticky: boolean = false;

  toggleSticky() {
    this.isSticky = !this.isSticky;
  }
}

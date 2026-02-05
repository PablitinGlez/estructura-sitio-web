import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { BreadcrumbsComponent } from '../pages/breadcrumbs/breadcrumbs.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterModule, FormsModule, BreadcrumbsComponent],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent {
  quickQuery = '';

  constructor(private router: Router) { }

  goSearch(): void {
    const q = (this.quickQuery || '').trim();

    this.router.navigate(['/busqueda'], { queryParams: { q } });
  }
}
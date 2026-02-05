import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-breadcrumb-card',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './breadcrumb-card.component.html',
    styleUrl: './breadcrumb-card.component.css'
})
export class BreadcrumbCardComponent {
    @Input() title: string = '';
    @Input() description: string = '';
    @Input() imageSrc: string = '';
    @Input() actionText: string = 'Ver más';
}

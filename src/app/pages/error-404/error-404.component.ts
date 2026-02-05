import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-error-404',
  standalone: true,
  imports: [],
  templateUrl: './error-404.component.html',
  styleUrl: './error-404.component.css'
})
export class Error404Component implements AfterViewInit {

  @ViewChild('container') container!: ElementRef;

  constructor(private router: Router) { }

  ngAfterViewInit() {
    // Focus for keyboard events (optional but good for UX)
  }

  goHome() {
    this.router.navigate(['/']);
  }
}

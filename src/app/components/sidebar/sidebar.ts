import { Component, EventEmitter, HostListener, Input, Output, inject } from '@angular/core';
import { NgClass, NgIf } from '@angular/common';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [NgIf, NgClass],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {
  currentYear = new Date().getFullYear();
  currentUrl = '';

  private sub: Subscription;

  constructor(private router: Router) {
    // Get the current url as it changes
    this.sub = this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.currentUrl = event.urlAfterRedirects;
      }
    });
  }

  @Input() open = false;
  @Output() close = new EventEmitter<void>();
  // private router = inject(Router);

  @HostListener('document:keydown.escape')
  onEsc() {
    if (this.open) this.close.emit();
  }

  // onNavigate(path?: string) {
  //   if (path) this.router.navigateByUrl(path);
  //   this.close.emit();
  // }

  onNavigate(target: string) {
    if (target.startsWith('#')) {
      const el = document.querySelector(target) as HTMLElement;
      if (el) {
        const header = document.querySelector('header');
        const headerOffset = header ? header.clientHeight : 0;
        const elementPosition = el.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
      this.close.emit();
    } else {
      this.router.navigateByUrl(target).then(() => this.close.emit());
    }
  }

  onOverlayClick(e: MouseEvent) {
    // Only close if the overlay itself (not the panel) is clicked
    if ((e.target as HTMLElement).id === 'sidebar-overlay') this.close.emit();
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}

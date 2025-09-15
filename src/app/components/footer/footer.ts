import { Component } from '@angular/core';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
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
    } else {
      this.router.navigateByUrl(target);
    }

    return false; // prevent href in <a/> anchor
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}

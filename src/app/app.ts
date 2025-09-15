import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Sidebar } from './components/sidebar/sidebar';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Sidebar, Footer],
  template: `
    <app-header (menuClick)="open = true"></app-header>
    <app-sidebar
      [open]="open"
      (close)="open = false">
    </app-sidebar>
    <main class="min-h-screen">
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
  `
})
export class App {
  protected readonly title = signal('thestatus.dev-angular');

  open = false;
}

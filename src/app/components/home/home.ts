// src/app/features/home/home.component.ts
import { Component } from '@angular/core';
import { Hero } from '../hero/hero';
import { HowItWorks } from '../how-it-works/how-it-works';
import { StatusDisplay } from '../status-display/status-display';

@Component({
  selector: 'ts-home',
  standalone: true,
  imports: [Hero, HowItWorks, StatusDisplay],
  template: `
    <main>
      <ts-hero />
      <ts-how-it-works />
      <ts-status-display />
      <!-- other sections -->
    </main>
  `,
})
export class Home {}

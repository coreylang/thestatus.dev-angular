// src/app/features/home/how-it-works/how-it-works.component.ts
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'ts-how-it-works',
  standalone: true,
  imports: [NgFor],
  templateUrl: './how-it-works.html',
  styleUrls: ['./how-it-works.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HowItWorks {
  steps = [
    {
      title: '1. Place Your Order',
      description: 'Customers order at the counter or kiosk. The order instantly appears in The Status system.',
      icon: '🍽️',
    },
    {
      title: '2. Watch It Prepare',
      description: 'The kitchen updates the status as your food is being prepared. Customers see progress live.',
      icon: '👨‍🍳',
    },
    {
      title: '3. Ready for Pickup',
      description: 'When the order is ready, the screen highlights it so customers know it’s time to grab their meal.',
      icon: '✅',
    },
  ];
}

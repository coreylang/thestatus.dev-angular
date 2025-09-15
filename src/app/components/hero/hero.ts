// src/app/features/home/hero/hero.component.ts
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgFor, NgForOf } from '@angular/common';

@Component({
  selector: 'ts-hero',
  standalone: true,
  imports: [NgFor, NgForOf],
  templateUrl: './hero.html',
  styleUrls: ['./hero.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  customer = 'Customer';
  steps = ['Received', 'Preparing', 'Ready'];
}

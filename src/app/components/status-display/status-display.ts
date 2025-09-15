import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'ts-status-display',
  standalone: true,
  templateUrl: './status-display.html',
  styleUrls: ['./status-display.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatusDisplay {}

import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'ts-setup',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './setup.html',
  styleUrl: './setup.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Setup {
  steps = [
    {
      title: '1. Get Your API Key',
      description: 'Sign in to The Status dashboard and generate an API key for your restaurant.',
    },
    {
      title: '2. Install Dependencies',
      description: 'Use npm or yarn to install the Status client library into your POS or web app.',
      code: 'npm install @thestatus/api',
    },
    {
      title: '3. Send Order Updates',
      description: 'Call the API whenever an order is received, prepared, or ready.',
      code: `import { StatusClient } from '@thestatus/api';

const client = new StatusClient({ apiKey: 'YOUR_API_KEY' });

client.updateOrder({
  id: 'order-123',
  customer: 'Athena L.',
  status: 'Preparing',
});`,
    },
    {
      title: '4. Display on Monitor',
      description: 'The Status automatically updates the customer‑facing screen in real time.',
    },
  ];
}

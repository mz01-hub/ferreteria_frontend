import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <main class="shell">
      <header class="topbar">
        <h1>Ferretería</h1>
        <p>Frontend en Angular 21 conectado a tu backend Java</p>
      </header>

      <router-outlet />
    </main>
  `,
  styles: [`
    .shell {
      font-family: Arial, sans-serif;
      padding: 24px;
      max-width: 1100px;
      margin: 0 auto;
    }

    .topbar {
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 1px solid #ddd;
    }

    .topbar h1 {
      margin: 0 0 8px;
    }

    .topbar p {
      margin: 0;
      color: #555;
    }
  `]
})
export class AppComponent {}
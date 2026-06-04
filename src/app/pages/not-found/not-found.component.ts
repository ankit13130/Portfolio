import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <div class="not-found">
      <h1>404</h1>
      <p>Page not found.</p>
      <a routerLink="/" class="btn">← Back Home</a>
    </div>
  `,
  styles: [`
    .not-found { min-height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:1rem; text-align:center; }
    h1 { font-family:var(--font-display); font-size:6rem; font-weight:800; color:var(--accent); letter-spacing:-0.04em; line-height:1; }
    p  { color:var(--text-3); font-size:1.2rem; }
    .btn { font-family:var(--font-body); font-size:.9rem; font-weight:500; padding:.6rem 1.4rem; border-radius:var(--radius-sm); background:var(--accent); color:#fff; text-decoration:none; transition:opacity .2s; &:hover { opacity:.85; } }
  `],
})
export class NotFoundComponent {}

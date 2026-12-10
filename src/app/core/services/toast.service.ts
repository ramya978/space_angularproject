import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';

/** Shows a toast inside the global `.toast-container` declared in app.html. */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly doc = inject(DOCUMENT);

  show(message: string, type: 'success' | 'error'): void {
    const container = this.doc.querySelector('.toast-container');
    if (!container) return;
    const toast = this.doc.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', type === 'error' ? 'alert' : 'status');
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3100);
  }
}

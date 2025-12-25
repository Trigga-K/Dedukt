import { Component, Input, Output, EventEmitter, signal, effect, } from '@angular/core';

@Component({
  selector: 'app-success-notification',
  standalone: true,
  imports: [],
  templateUrl: './success-notification.html',
  styleUrl: './success-notification.css',
  host: {
    'class': 'fixed top-8 right-8 z-50',
    '[class.animate-slide-in]': 'true',
  },
})
export class SuccessNotificationComponent {
  @Input() message: string = 'Changes Saved';
  @Input() subText: string = 'Your settings updates have been applied';
  @Input() autoHideMs: number = 4000; 

  @Output() closed = new EventEmitter<void>();

  private timerId = signal<number | null>(null);

  constructor() {
    effect(() => {
      if (this.autoHideMs > 0) {
        const id = setTimeout(() => {
          this.close();
        }, this.autoHideMs);

        this.timerId.set(id);

        return () => {
          if (this.timerId() !== null) {
            clearTimeout(this.timerId()!);
            this.timerId.set(null);
          }
        };
      }
      return;
    });

  }

  close(): void {
    if (this.timerId() !== null) {
      clearTimeout(this.timerId()!);
      this.timerId.set(null);
    }
    this.closed.emit();
  }
}
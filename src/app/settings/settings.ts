import { Component, signal, effect, WritableSignal } from '@angular/core';
import { Sidebar } from '../shared/sidebar/sidebar';
import { SuccessNotificationComponent } from '../shared/success-notification/success-notification';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [Sidebar, SuccessNotificationComponent],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class SettingsComponent {
  initiationDay = signal(22);
  commencementDay = signal(25);
  endDay = signal(5);
  showToast = signal(false);
  message = 'Changes Saved';
  subText = 'Your settings updates have been applied';

  notificationChannel = signal<'slack' | 'email'>('slack');
  emails = signal<string[]>(['paschal.o@dedukt.com']);

  editingInitiation = signal(false);
  editingCommencement = signal(false);
  editingEnd = signal(false);
  editingNotification = signal(false);

  tempNotificationChannel: 'slack' | 'email' = 'slack';
  tempEmails: string[] = [];
  tempNewEmail = signal('');

  showSuccess = signal(false);

  constructor() {
    effect(() => {
      if (this.showSuccess()) {
        const timer = setTimeout(() => this.showSuccess.set(false), 3000);
        return () => clearTimeout(timer);
      }
      return;
    });
  }

  incrementDay(field: 'initiation' | 'commencement' | 'end') {
    const map: Record<string, WritableSignal<number>> = {
      initiation: this.initiationDay,
      commencement: this.commencementDay,
      end: this.endDay,
    };

    const current = map[field]();
    if (current < 31) {
      map[field].set(current + 1);
    }
  }

  decrementDay(field: 'initiation' | 'commencement' | 'end') {
    const map: Record<string, WritableSignal<number>> = {
      initiation: this.initiationDay,
      commencement: this.commencementDay,
      end: this.endDay,
    };

    const current = map[field]();
    if (current > 1) {
      map[field].set(current - 1);
    }
  }

  startEditing(section: 'initiation' | 'commencement' | 'end' | 'notification'): void {
    if (section === 'notification') {
      this.tempNotificationChannel = this.notificationChannel();
      this.tempEmails = this.emails().slice();
      this.tempNewEmail.set('');
      this.editingNotification.set(true);
      return;
    }

    if (section === 'initiation') {
      this.editingInitiation.set(true);
    } else if (section === 'commencement') {
      this.editingCommencement.set(true);
    } else if (section === 'end') {
      this.editingEnd.set(true);
    }
  }

  // Save all changes
  saveChanges(): void {
    if (this.editingNotification()) {
      this.notificationChannel.set(this.tempNotificationChannel);
      this.emails.set(this.tempEmails);
    }

    this.editingInitiation.set(false);
    this.editingCommencement.set(false);
    this.editingEnd.set(false);
    this.editingNotification.set(false);

   
    this.showSuccess.set(true);
  }

  addEmail(): void {
    const email = this.tempNewEmail().trim();
    if (email && email.includes('@')) {
      this.tempEmails.push(email);
      this.tempNewEmail.set('');
    }
  }

  removeEmail(index: number): void {
    this.tempEmails = this.tempEmails.filter((_, i) => i !== index);
  }

  closeSuccessToast(): void {
    this.showSuccess.set(false);
  }
}

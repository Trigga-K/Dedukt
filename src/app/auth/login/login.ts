import { Component, inject, signal, computed } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SuccessNotificationComponent } from '../../shared/success-notification/success-notification';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, SuccessNotificationComponent],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  // Reactive state with signals
  successMessage = signal(false);
  isLoading = signal(false);
  showPassword = signal(false);

  message = 'Login Successful';
  subText = 'Redirecting to Settings Page';

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    remember: [false],
  });

  emailError = computed(() => {
    const control = this.form.get('email');
    if (!control?.touched) return '';
    if (control?.hasError('required')) return 'Email is required';
    if (control?.hasError('email')) return 'Please enter a valid email address';
    return '';
  });

  passwordError = computed(() => {
    const control = this.form.get('password');
    if (!control?.touched) return '';
    if (control?.hasError('required')) return 'Password is required';
    if (control?.hasError('minlength')) return 'Password must be at least 6 characters';
    return '';
  });

  async onSubmit(): Promise<void> {
    if (this.form.invalid || this.isLoading()) return;

    this.isLoading.set(true);

    this.form.markAllAsTouched();

    await new Promise((resolve) => setTimeout(resolve, 800));

    localStorage.setItem('isLoggedIn', 'true');

    this.successMessage.set(true);

    setTimeout(() => this.successMessage.set(false), 4000);

    setTimeout(() => {
      this.router.navigate(['/settings']);
    }, 1500);

    this.isLoading.set(false);
  }

  togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  closeSuccessMessage(): void {
    this.successMessage.set(false);
  }
}

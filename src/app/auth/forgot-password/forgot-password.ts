import { Component, inject, signal, computed } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SuccessNotificationComponent } from '../../shared/success-notification/success-notification';
import { CommonModule } from '@angular/common';


type Step = 'email' | 'otp' | 'newPassword';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SuccessNotificationComponent],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPasswordComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  step = signal<Step>('email');
  showSuccessText = signal(false);
  isLoading = signal(false);
  showNewPassword = signal(false);
  showConfirmPassword = signal(false);
  countdown = signal(30);
  canResend = signal(false);
  private countdownInterval?: any;

  toastMessage = 'Password Reset Successful';
  subText = 'Redirecting to Login page.';

  
  emailForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  otpForm = this.fb.group({
    otp: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
  });

  passwordMatchValidator = (group: any) => {
    const newPass = group.get('newPassword')?.value;
    const confirmPass = group.get('confirmPassword')?.value;
    return newPass && confirmPass && newPass === confirmPass ? null : { mismatch: true };
  };

  passwordForm = this.fb.group(
    {
      newPassword: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/
          ),
        ],
      ],
      confirmPassword: ['', Validators.required],
    },
    { validators: this.passwordMatchValidator }
  );


  getEmailError(): string {
    const control = this.emailForm.controls.email;
    if (!control.touched && !control.dirty) return '';
    if (control.hasError('required')) return 'Email is required';
    if (control.hasError('email')) return 'Please enter a valid email address';
    return '';
  }

  getOtpError(): string {
    const control = this.otpForm.controls.otp;
    if (!control.touched && !control.dirty) return '';
    if (control.hasError('required')) return 'OTP is required';
    if (control.hasError('pattern')) return 'Please enter a valid 6-digit code';
    return '';
  }

  getNewPasswordError(): string {
    const control = this.passwordForm.controls.newPassword;
    if (!control.touched && !control.dirty) return '';
    if (control.hasError('required')) return 'New password is required';
    if (control.hasError('minlength')) return 'Password must be at least 8 characters';
    if (control.hasError('pattern')) return 'Password must contain uppercase, lowercase, number, and special character';
    return '';
  }

  getConfirmPasswordError(): string {
    const control = this.passwordForm.controls.confirmPassword;
    if (!control.touched && !control.dirty) return '';
    if (control.hasError('required')) return 'Please confirm your password';
    if (this.passwordForm.errors?.['mismatch']) return 'Passwords do not match';
    return '';
  }

  formatCountdown(): string {
    const seconds = this.countdown();
    return `0:${seconds.toString().padStart(2, '0')}`;
  }

  startCountdown(): void {
    this.countdown.set(30);
    this.canResend.set(false);
    
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }

    this.countdownInterval = setInterval(() => {
      const current = this.countdown();
      if (current > 0) {
        this.countdown.set(current - 1);
      } else {
        this.canResend.set(true);
        if (this.countdownInterval) {
          clearInterval(this.countdownInterval);
        }
      }
    }, 1000);
  }

  async resendOtp(): Promise<void> {
    if (!this.canResend() || this.isLoading()) return;
    
    this.isLoading.set(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    this.isLoading.set(false);
    
    this.otpForm.controls.otp.reset();
    
    this.startCountdown();
  }

  async onEmailSubmit(): Promise<void> {
    if (this.emailForm.invalid || this.isLoading()) return;
    this.emailForm.markAllAsTouched();
    this.isLoading.set(true);

    
    await new Promise(resolve => setTimeout(resolve, 800));
    this.step.set('otp');
    this.isLoading.set(false);
    this.startCountdown();
  }

  async onOtpSubmit(): Promise<void> {
    if (this.otpForm.invalid || this.isLoading()) return;
    this.otpForm.markAllAsTouched();
    this.isLoading.set(true);

    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
    
    this.step.set('newPassword');
    this.isLoading.set(false);
  }

  async onPasswordSubmit(): Promise<void> {
    if (this.passwordForm.invalid || this.isLoading()) return;

    this.passwordForm.markAllAsTouched();
    this.isLoading.set(true);

    await new Promise(resolve => setTimeout(resolve, 1000));

    this.isLoading.set(false);


    this.showSuccessText.set(true);

    
    setTimeout(() => {
      this.showSuccessText.set(false);
      this.router.navigate(['/login']);
    }, 4000);
  }


  toggleNewPassword(): void {
    this.showNewPassword.update(prev => !prev);
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword.update(prev => !prev);
  }

  closeSuccessText(): void {
    this.showSuccessText.set(false);
  }

  ngOnDestroy(): void {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
  }
}
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FirebaseService } from '../../services/firebase.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {
  fullName = '';
  email = '';
  password = '';
  confirmPassword = '';
  agreeTerms = false;
  showPassword = false;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private firebaseService: FirebaseService,
    private router: Router
  ) {}

  get passwordStrength(): string {
    if (this.password.length < 6) return 'weak';
    if (this.password.length < 8) return 'medium';
    const hasUpper = /[A-Z]/.test(this.password);
    const hasLower = /[a-z]/.test(this.password);
    const hasNumber = /[0-9]/.test(this.password);
    const hasSpecial = /[!@#$%^&*]/.test(this.password);
    const score = [hasUpper, hasLower, hasNumber, hasSpecial].filter(Boolean).length;
    if (score >= 3 && this.password.length >= 8) return 'strong';
    if (score >= 2) return 'medium';
    return 'weak';
  }

  get passwordStrengthText(): string {
    switch (this.passwordStrength) {
      case 'strong': return 'Strong password';
      case 'medium': return 'Medium strength';
      default: return 'Weak password';
    }
  }

  async registerWithEmail() {
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    try {
      await this.firebaseService.registerWithEmail(this.email, this.password);
      this.successMessage = 'Account created! A verification email has been sent to ' + this.email + '. Please verify your email before logging in.';
      await this.firebaseService.logout();
    } catch (error: any) {
      this.errorMessage = this.getErrorMessage(error.code);
    } finally {
      this.isLoading = false;
    }
  }

  async registerWithGoogle() {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      await this.firebaseService.loginWithGoogle();
      this.router.navigate(['/']);
    } catch (error: any) {
      this.errorMessage = this.getErrorMessage(error.code);
    } finally {
      this.isLoading = false;
    }
  }

  private getErrorMessage(code: string): string {
    switch (code) {
      case 'auth/email-already-in-use':
        return 'An account with this email already exists.';
      case 'auth/weak-password':
        return 'Password is too weak. Use at least 6 characters.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/popup-closed-by-user':
        return 'Google sign-up was cancelled.';
      default:
        return 'An error occurred. Please try again.';
    }
  }
}

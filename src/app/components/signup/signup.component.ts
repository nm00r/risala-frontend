import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../share/services/auth/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent {
  signupForm!: FormGroup;
  showPassword: boolean = false;
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    
    if (this.authService.isLoggedIn) {
      this.router.navigate(['/']);
    }

    this.signupForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      gender: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10,11}$/)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    return null;
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    if (this.signupForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      const registerData = {
        firstName: this.signupForm.value.firstName,
        lastName: this.signupForm.value.lastName,
        gender: this.signupForm.value.gender,
        email: this.signupForm.value.email,
        phoneNumber: this.signupForm.value.phone,
        password: this.signupForm.value.password,
        confirmPassword: this.signupForm.value.confirmPassword
      };

      this.authService.register(registerData).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.router.navigate(['/']);
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.error?.message || 'حدث خطأ أثناء التسجيل. يرجى المحاولة مرة أخرى';
          console.error('Registration error:', error);
        }
      });
    } else {
      this.signupForm.markAllAsTouched();
    }
  }

  get firstNameControl() {
    return this.signupForm.get('firstName');
  }

  get lastNameControl() {
    return this.signupForm.get('lastName');
  }

  get genderControl() {
    return this.signupForm.get('gender');
  }

  get emailControl() {
    return this.signupForm.get('email');
  }

  get phoneControl() {
    return this.signupForm.get('phone');
  }

  get passwordControl() {
    return this.signupForm.get('password');
  }

  get confirmPasswordControl() {
    return this.signupForm.get('confirmPassword');
  }

  get acceptTermsControl() {
    return this.signupForm.get('acceptTerms');
  }

  getFirstNameError(): string {
    if (this.firstNameControl?.hasError('required')) {
      return 'الاسم الأول مطلوب';
    }
    if (this.firstNameControl?.hasError('minlength')) {
      return 'الاسم يجب أن يكون حرفين على الأقل';
    }
    return '';
  }

  getLastNameError(): string {
    if (this.lastNameControl?.hasError('required')) {
      return 'اسم العائلة مطلوب';
    }
    if (this.lastNameControl?.hasError('minlength')) {
      return 'الاسم يجب أن يكون حرفين على الأقل';
    }
    return '';
  }

  getGenderError(): string {
    if (this.genderControl?.hasError('required')) {
      return 'الجنس مطلوب';
    }
    return '';
  }

  getEmailError(): string {
    if (this.emailControl?.hasError('required')) {
      return 'البريد الإلكتروني مطلوب';
    }
    if (this.emailControl?.hasError('email')) {
      return 'البريد الإلكتروني غير صحيح';
    }
    return '';
  }

  getPhoneError(): string {
    if (this.phoneControl?.hasError('required')) {
      return 'رقم الجوال مطلوب';
    }
    if (this.phoneControl?.hasError('pattern')) {
      return 'رقم الجوال غير صحيح (10-11 رقم)';
    }
    return '';
  }

  getPasswordError(): string {
    if (this.passwordControl?.hasError('required')) {
      return 'كلمة المرور مطلوبة';
    }
    if (this.passwordControl?.hasError('minlength')) {
      return 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
    }
    return '';
  }

  getConfirmPasswordError(): string {
    if (this.confirmPasswordControl?.hasError('required')) {
      return 'تأكيد كلمة المرور مطلوب';
    }
    if (this.confirmPasswordControl?.hasError('passwordMismatch')) {
      return 'كلمة المرور غير متطابقة';
    }
    return '';
  }
}
import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidatorFn, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registerForm!: FormGroup;
  showPassword = false;
  isSubmitting = false;
  maxDate!: string;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    this.setMaxDate();
  }

  initForm(): void {
    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
      birthDate: ['', [Validators.required, this.minAgeValidator(13)]],
      terms: [false, Validators.requiredTrue]
    }, { validators: this.passwordMatchValidator });

    // Watch for password changes to validate confirmPassword
    this.registerForm.get('password')?.valueChanges.subscribe(() => {
      this.confirmPasswordField.updateValueAndValidity();
    });
  }

  setMaxDate(): void {
    this.maxDate = new Date().toISOString().split('T')[0];
  }

  // Custom validator for minimum age
  minAgeValidator(minAge: number): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      if (!control.value) return null;
      
      const birthDate = new Date(control.value);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      
      return age >= minAge ? null : { minAge: { requiredAge: minAge, actualAge: age } };
    };
  }

  // Custom validator for password matching
  passwordMatchValidator: ValidatorFn = (form: AbstractControl): { [key: string]: any } | null => {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (!password || !confirmPassword) return null;
    
    return password.value === confirmPassword.value ? null : { mustMatch: true };
  };

  // Getters for easy template access
  get emailField() { return this.registerForm.get('email')!; }
  get passwordField() { return this.registerForm.get('password')!; }
  get confirmPasswordField() { return this.registerForm.get('confirmPassword')!; }
  get birthDateField() { return this.registerForm.get('birthDate')!; }
  get termsField() { return this.registerForm.get('terms')!; }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.isSubmitting = true;
      
      // Simulate API call
      setTimeout(() => {
        console.log('Form Submitted:', this.registerForm.value);
        alert('Registration successful! 🎉');
        this.isSubmitting = false;
        this.registerForm.reset();
      }, 2000);
    } else {
      // Mark all fields as touched to show errors
      Object.keys(this.registerForm.controls).forEach(key => {
        this.registerForm.get(key)?.markAsTouched();
      });
    }
  }

  onLoginClick(event: Event): void {
    event.preventDefault();
    // Navigate to login or emit event
    console.log('Navigate to login');
  }

}

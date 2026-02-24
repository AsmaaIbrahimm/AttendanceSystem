import { Component, signal, ChangeDetectionStrategy, inject, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-reset-password',
  imports: [CommonModule, ReactiveFormsModule, MatIconModule],
  template: `
    <div class="h-screen flex flex-col lg:flex-row bg-white overflow-hidden">
      <!-- Left Side: Immersive Visual -->
      <div class="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-8 text-white bg-gradient-to-br from-indigo-900 via-slate-950 to-purple-900">
        <!-- Animated Background Shapes -->
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          <div class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px] animate-pulse"></div>
          <div class="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 rounded-full blur-[120px] animate-pulse" style="animation-delay: 2s"></div>
        </div>
        
        <div class="relative z-10 animate-in fade-in slide-in-from-left duration-1000">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-10 h-10 bg-white/10 backdrop-blur-xl rounded-xl flex items-center justify-center border border-white/20 shadow-2xl">
              <mat-icon class="text-sky-400">fingerprint</mat-icon>
            </div>
            <span class="text-xl font-display font-bold tracking-tight">Attendify<span class="text-sky-400">.</span></span>
          </div>
          
          <h2 class="text-4xl font-display font-bold leading-[1.1] mb-4">
            Almost There! <br>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-purple-400">Secure Your Account.</span>
          </h2>
          <p class="text-slate-300 text-base max-w-md leading-relaxed font-light">
            Create a strong, unique password to ensure your account remains protected. Your security is our priority.
          </p>
        </div>

        <!-- Visual: Password Security Concept -->
        <div class="relative z-10 animate-in zoom-in fade-in duration-1000 delay-300">
          <div class="bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 p-8 shadow-2xl max-w-sm">
            <div class="flex flex-col gap-4">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center">
                  <mat-icon class="text-white text-sm">check</mat-icon>
                </div>
                <p class="text-xs font-bold">At least 8 characters</p>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                  <mat-icon class="text-white text-sm">check</mat-icon>
                </div>
                <p class="text-xs font-bold">Numbers & Symbols</p>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                  <mat-icon class="text-white text-sm">check</mat-icon>
                </div>
                <p class="text-xs font-bold">Uppercase Letters</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Side: Reset Password Form -->
      <div class="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 bg-slate-50/30 overflow-hidden">
        <div class="w-full max-w-md animate-in fade-in slide-in-from-bottom duration-700">
          <!-- Mobile Logo -->
          <div class="lg:hidden flex flex-col items-center mb-8">
            <div class="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center shadow-xl mb-3">
              <mat-icon class="text-sky-400 text-2xl h-auto w-auto">fingerprint</mat-icon>
            </div>
            <span class="text-xl font-display font-bold text-slate-900">Attendify</span>
          </div>

          <div class="bg-white rounded-[2rem] shadow-2xl shadow-slate-200/60 p-8 sm:p-10 border border-slate-100">
            <div class="mb-6">
              <h1 class="text-3xl font-display font-bold text-slate-900 tracking-tight">New Password</h1>
              <p class="text-slate-500 mt-2 text-base font-light">Create a strong password for your account.</p>
            </div>

            <form [formGroup]="resetForm" (ngSubmit)="onSubmit()" class="space-y-6">
              <!-- Email (Read-only) -->
              <div class="relative pt-4">
                <div class="relative">
                  <mat-icon class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg">mail_outline</mat-icon>
                  <input 
                    id="email-readonly"
                    type="email" 
                    formControlName="email"
                    readonly
                    placeholder=" "
                    class="floating-label-input peer w-full pl-12 pr-4 py-3.5 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 outline-none cursor-not-allowed font-medium text-sm"
                  />
                  <label 
                    for="email-readonly" 
                    class="absolute left-12 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-all duration-300 origin-left"
                  >Email Address</label>
                </div>
              </div>

              <!-- New Password -->
              <div [class.animate-shake]="resetForm.get('password')?.invalid && resetForm.get('password')?.touched" class="relative pt-4">
                <div class="relative group">
                  <mat-icon 
                    class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg transition-all duration-300 group-focus-within:text-indigo-600"
                  >lock_outline</mat-icon>
                  <input 
                    id="password"
                    [type]="showPassword() ? 'text' : 'password'" 
                    formControlName="password"
                    placeholder=" "
                    [class.border-red-500]="resetForm.get('password')?.invalid && resetForm.get('password')?.touched"
                    class="floating-label-input peer w-full pl-12 pr-14 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium text-sm"
                  />
                  <label 
                    for="password" 
                    class="absolute left-12 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-all duration-300 origin-left"
                  >New Password</label>
                  <button 
                    type="button"
                    (click)="togglePassword()"
                    class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors"
                  >
                    <mat-icon class="text-lg">{{ showPassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
                  </button>
                </div>

                <!-- Password Strength Indicator -->
                @if (resetForm.get('password')?.value) {
                  <div class="mt-2 px-1">
                    <div class="flex gap-1 h-1">
                      <div class="flex-1 rounded-full transition-all duration-500" [class.bg-red-500]="passwordStrength() >= 1" [class.bg-slate-200]="passwordStrength() < 1"></div>
                      <div class="flex-1 rounded-full transition-all duration-500" [class.bg-amber-500]="passwordStrength() >= 2" [class.bg-slate-200]="passwordStrength() < 2"></div>
                      <div class="flex-1 rounded-full transition-all duration-500" [class.bg-emerald-500]="passwordStrength() >= 3" [class.bg-slate-200]="passwordStrength() < 3"></div>
                    </div>
                    <p class="text-[9px] mt-1 font-bold uppercase tracking-wider" 
                      [class.text-red-500]="passwordStrength() === 1"
                      [class.text-amber-500]="passwordStrength() === 2"
                      [class.text-emerald-500]="passwordStrength() === 3"
                    >
                      {{ passwordStrengthText() }}
                    </p>
                  </div>
                }

                @if (resetForm.get('password')?.invalid && resetForm.get('password')?.touched) {
                  <p class="text-red-500 text-[10px] mt-1 ml-1 flex items-center gap-1 font-semibold">
                    <mat-icon class="text-[10px] h-auto w-auto">error_outline</mat-icon>
                    Password must be at least 8 characters
                  </p>
                }
              </div>

              <!-- Confirm Password -->
              <div [class.animate-shake]="(resetForm.get('confirmPassword')?.invalid || resetForm.errors?.['mismatch']) && resetForm.get('confirmPassword')?.touched" class="relative pt-4">
                <div class="relative group">
                  <mat-icon 
                    class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg transition-all duration-300 group-focus-within:text-indigo-600"
                  >lock_clock</mat-icon>
                  <input 
                    id="confirmPassword"
                    [type]="showConfirmPassword() ? 'text' : 'password'" 
                    formControlName="confirmPassword"
                    placeholder=" "
                    [class.border-red-500]="(resetForm.get('confirmPassword')?.invalid || resetForm.errors?.['mismatch']) && resetForm.get('confirmPassword')?.touched"
                    class="floating-label-input peer w-full pl-12 pr-14 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium text-sm"
                  />
                  <label 
                    for="confirmPassword" 
                    class="absolute left-12 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-all duration-300 origin-left"
                  >Confirm Password</label>
                  <button 
                    type="button"
                    (click)="toggleConfirmPassword()"
                    class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors"
                  >
                    <mat-icon class="text-lg">{{ showConfirmPassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
                  </button>
                </div>
                @if (resetForm.errors?.['mismatch'] && resetForm.get('confirmPassword')?.touched) {
                  <p class="text-red-500 text-[10px] mt-1 ml-1 flex items-center gap-1 font-semibold">
                    <mat-icon class="text-[10px] h-auto w-auto">error_outline</mat-icon>
                    Passwords do not match
                  </p>
                }
              </div>

              @if (errorMsg()) {
                <div class="p-3 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2 text-red-600 text-xs font-medium">
                  <mat-icon class="text-base">error</mat-icon>
                  {{ errorMsg() }}
                </div>
              }

              <button 
                type="submit"
                [disabled]="resetForm.invalid || isLoading()"
                class="btn-3d w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-3 mt-2"
              >
                @if (isLoading()) {
                  <div class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span class="animate-pulse">Updating...</span>
                } @else {
                  Reset Password
                  <mat-icon class="text-sky-400 text-lg">check_circle</mat-icon>
                }
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ResetPassword implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  resetForm = this.fb.group({
    email: [''],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required]]
  }, { validators: this.passwordMatchValidator });

  isLoading = signal(false);
  showPassword = signal(false);
  showConfirmPassword = signal(false);
  errorMsg = signal('');

  passwordStrength = computed(() => {
    const password = this.resetForm.get('password')?.value || '';
    if (!password) return 0;
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password) || /[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  });

  passwordStrengthText = computed(() => {
    const strength = this.passwordStrength();
    if (strength === 0) return '';
    if (strength === 1) return 'Weak';
    if (strength === 2) return 'Medium';
    return 'Strong';
  });

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['email']) {
        this.resetForm.patchValue({ email: params['email'] });
      }
    });
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirm = control.get('confirmPassword');
    return password && confirm && password.value !== confirm.value ? { mismatch: true } : null;
  }

  togglePassword() { this.showPassword.update(v => !v); }
  toggleConfirmPassword() { this.showConfirmPassword.update(v => !v); }

  onSubmit() {
    if (this.resetForm.valid) {
      this.isLoading.set(true);
      this.errorMsg.set('');
      
      // Simulate API call
      setTimeout(() => {
        // Randomly simulate "Token Expired" for demo
        if (Math.random() > 0.8) {
          this.errorMsg.set('Reset token has expired. Please request a new one.');
          this.isLoading.set(false);
        } else {
          this.isLoading.set(false);
          this.router.navigate(['/reset-success']);
        }
      }, 1500);
    }
  }
}

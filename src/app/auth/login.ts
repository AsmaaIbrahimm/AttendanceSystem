import { Component, signal, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MatIconModule],
  template: `
    <div class="h-screen flex flex-col lg:flex-row bg-white overflow-hidden">
      <!-- Left Side: Immersive Visual (Attendance Theme) -->
      <div class="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-8 text-white bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-900">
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
            Track Your Presence. <br>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-purple-400">Build Your Future.</span>
          </h2>
          <p class="text-slate-300 text-base max-w-md leading-relaxed font-light">
            The next generation of attendance management. Seamlessly track participation and unlock your team's full potential.
          </p>
        </div>

        <!-- Visual: Calendar/Attendance Card -->
        <div class="relative z-10 animate-in zoom-in fade-in duration-1000 delay-300">
          <div class="bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 shadow-2xl max-w-sm">
            <div class="flex items-center justify-between mb-4">
              <span class="font-bold text-base">Attendance Overview</span>
              <span class="text-[10px] bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded-full border border-sky-500/30">February 2026</span>
            </div>
            
            <div class="grid grid-cols-7 gap-2 mb-4">
              @for (day of [1,2,3,4,5,6,7,8,9,10,11,12,13,14]; track day) {
                <div 
                  class="aspect-square rounded-lg flex items-center justify-center text-[9px] font-bold transition-all"
                  [class.bg-sky-500]="day <= 10"
                  [class.text-white]="day <= 10"
                  [class.bg-white/5]="day > 10"
                  [class.text-slate-500]="day > 10"
                >
                  {{ day }}
                </div>
              }
            </div>

            <div class="flex items-center gap-3 p-3 bg-sky-500/10 rounded-xl border border-sky-500/20">
              <div class="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center shadow-lg shadow-sky-500/40">
                <mat-icon class="text-white text-sm">check</mat-icon>
              </div>
              <div>
                <p class="text-xs font-bold">Attendance Marked</p>
                <p class="text-[9px] text-sky-300">Successfully recorded at 09:00 AM</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Side: Login Form -->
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
              <h1 class="text-3xl font-display font-bold text-slate-900 tracking-tight">Sign In</h1>
              <p class="text-slate-500 mt-2 text-base font-light">Welcome back! Access your dashboard.</p>
            </div>

            <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-6">
              <!-- Email Field -->
              <div [class.animate-shake]="loginForm.get('email')?.invalid && loginForm.get('email')?.touched" class="relative pt-4">
                <div class="relative group">
                  <mat-icon 
                    class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg transition-all duration-300 group-focus-within:text-indigo-600"
                  >mail_outline</mat-icon>
                  <input 
                    id="email"
                    type="email" 
                    formControlName="email"
                    placeholder=" "
                    [class.border-red-500]="loginForm.get('email')?.invalid && loginForm.get('email')?.touched"
                    class="floating-label-input peer w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium text-sm"
                  />
                  <label 
                    for="email" 
                    class="absolute left-12 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-all duration-300 origin-left"
                  >Email Address</label>
                </div>
                @if (loginForm.get('email')?.invalid && loginForm.get('email')?.touched) {
                  <p class="text-red-500 text-[10px] mt-1 ml-1 flex items-center gap-1 font-semibold">
                    <mat-icon class="text-[10px] h-auto w-auto">error_outline</mat-icon>
                    Invalid email address
                  </p>
                }
              </div>

              <!-- Password Field -->
              <div [class.animate-shake]="loginForm.get('password')?.invalid && loginForm.get('password')?.touched" class="relative pt-4">
                <div class="relative group">
                  <mat-icon 
                    class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg transition-all duration-300 group-focus-within:text-indigo-600"
                  >lock_open</mat-icon>
                  <input 
                    id="password"
                    [type]="showPassword() ? 'text' : 'password'" 
                    formControlName="password"
                    placeholder=" "
                    autocomplete="new-password"
                    [class.border-red-500]="loginForm.get('password')?.invalid && loginForm.get('password')?.touched"
                    class="floating-label-input peer w-full pl-12 pr-14 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium text-sm"
                  />
                  <label 
                    for="password" 
                    class="absolute left-12 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-all duration-300 origin-left"
                  >Password</label>
                  <button 
                    type="button"
                    (click)="togglePassword()"
                    class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors"
                  >
                    <mat-icon class="text-lg">{{ showPassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
                  </button>
                </div>
                
                @if (loginForm.get('password')?.invalid && loginForm.get('password')?.touched) {
                  <p class="text-red-500 text-[10px] mt-1 ml-1 flex items-center gap-1 font-semibold">
                    <mat-icon class="text-[10px] h-auto w-auto">error_outline</mat-icon>
                    Password is required
                  </p>
                }
              </div>

              <div class="flex items-center justify-between pt-1">
                <label class="flex items-center cursor-pointer group">
                  <div class="relative">
                    <input type="checkbox" class="peer sr-only">
                    <div class="w-4 h-4 bg-slate-100 border-2 border-slate-200 rounded peer-checked:bg-indigo-600 peer-checked:border-indigo-600 transition-all"></div>
                    <mat-icon class="absolute inset-0 text-white text-[10px] flex items-center justify-center opacity-0 peer-checked:opacity-100 transition-opacity">check</mat-icon>
                  </div>
                  <span class="ml-2 text-xs font-medium text-slate-600 group-hover:text-slate-900 transition-colors">Stay signed in</span>
                </label>
                <a routerLink="/forgot-password" class="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors">Forgot Password?</a>
              </div>

              <!-- Login Attempts Counter -->
              @if (attemptsLeft() < 3 && attemptsLeft() > 0) {
                <div class="p-3 bg-red-50 border border-red-100 rounded-xl flex items-center justify-between animate-in slide-in-from-top duration-300">
                  <div class="flex items-center gap-2 text-red-600 text-[11px] font-bold uppercase tracking-wider">
                    <mat-icon class="text-sm">warning</mat-icon>
                    Invalid Password
                  </div>
                  <div class="text-red-700 text-xs font-black">
                    {{ attemptsLeft() }} attempts remaining
                  </div>
                </div>
              } @else if (attemptsLeft() === 0) {
                <div class="p-3 bg-slate-900 text-white rounded-xl flex items-center gap-3 animate-in zoom-in duration-300">
                  <mat-icon class="text-red-500">lock</mat-icon>
                  <div class="text-xs font-bold">Account locked. Please contact support.</div>
                </div>
              }

              <button 
                type="submit"
                [disabled]="loginForm.invalid || isLoading() || attemptsLeft() === 0"
                class="btn-3d w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-3 mt-2"
              >
                @if (isLoading()) {
                  <div class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span class="animate-pulse">Verifying...</span>
                } @else {
                  Sign In to Dashboard
                  <mat-icon class="text-sky-400 text-lg">arrow_forward</mat-icon>
                }
              </button>
            </form>

            <div class="relative my-6">
              <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-slate-100"></div></div>
              <div class="relative flex justify-center text-[10px]"><span class="px-3 bg-white text-slate-400 font-bold uppercase tracking-widest">or</span></div>
            </div>

            <button 
              type="button"
              (click)="loginWithGoogle()"
              class="w-full py-3 px-4 bg-white border-2 border-slate-100 hover:border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-xl transition-all flex items-center justify-center gap-3 shadow-sm text-sm"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Sign in with Google
            </button>

            <p class="text-center mt-6 text-slate-500 text-xs font-medium">
              Don't have an account? 
              <a routerLink="/signup" class="text-indigo-600 font-bold hover:underline underline-offset-4">Create Account</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Login {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  isLoading = signal(false);
  showPassword = signal(false);
  attemptsLeft = signal(3);

  togglePassword() {
    this.showPassword.update(v => !v);
  }

  onSubmit() {
    if (this.loginForm.valid && this.attemptsLeft() > 0) {
      this.isLoading.set(true);
      const email = this.loginForm.get('email')?.value;
      const password = this.loginForm.get('password')?.value;
      
      // Simulate API call with localStorage check
      setTimeout(() => {
        this.isLoading.set(false);
        
        // Retrieve stored user data
        const storedUserJson = localStorage.getItem(`user_${email}`);
        let isValid = false;

        if (storedUserJson) {
          const storedUser = JSON.parse(storedUserJson);
          if (storedUser.password === password) {
            isValid = true;
          }
        } else if (password === 'password123') {
          // Fallback for default demo account
          isValid = true;
        }

        if (!isValid) {
          this.attemptsLeft.update(a => Math.max(0, a - 1));
          if (this.attemptsLeft() === 0) {
            console.log('Account locked');
          }
        } else {
          alert('Login successful!');
          this.router.navigate(['/dashboard']);
        }
      }, 1500);
    }
  }

  loginWithGoogle() {
    console.log('Google login clicked');
    alert('Redirecting to Google login...');
  }
}

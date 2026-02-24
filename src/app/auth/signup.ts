import { Component, signal, ChangeDetectionStrategy, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-signup',
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MatIconModule],
  template: `
    <div class="h-screen flex flex-col lg:flex-row bg-white overflow-hidden">
      <!-- Left Side: Immersive Visual -->
      <div class="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-8 text-white bg-gradient-to-br from-emerald-900 via-teal-950 to-slate-900">
        <!-- Animated Background Shapes -->
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          <div class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse"></div>
          <div class="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-teal-500/10 rounded-full blur-[120px] animate-pulse" style="animation-delay: 2s"></div>
        </div>
        
        <div class="relative z-10 animate-in fade-in slide-in-from-left duration-1000">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-10 h-10 bg-white/10 backdrop-blur-xl rounded-xl flex items-center justify-center border border-white/20 shadow-2xl">
              <mat-icon class="text-emerald-400">fingerprint</mat-icon>
            </div>
            <span class="text-xl font-display font-bold tracking-tight">Attendify<span class="text-emerald-400">.</span></span>
          </div>
          
          <h2 class="text-4xl font-display font-bold leading-[1.1] mb-4">
            Join the Future of <br>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Time Management.</span>
          </h2>
          <p class="text-slate-300 text-base max-w-md leading-relaxed font-light">
            Create your account in seconds and start building a more productive and transparent workplace today.
          </p>
        </div>

        <!-- Visual: Success Illustration Concept -->
        <div class="relative z-10 animate-in zoom-in fade-in duration-1000 delay-300">
          <div class="bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 p-8 shadow-2xl max-w-sm text-center">
            <div class="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/40">
              <mat-icon class="text-white text-4xl h-auto w-auto">verified_user</mat-icon>
            </div>
            <h3 class="text-xl font-bold mb-1">Attendance Marked</h3>
            <p class="text-emerald-300 text-xs mb-6">Successfully recorded for all team members.</p>
            
            <div class="flex justify-center -space-x-2">
              @for (i of [1,2,3,4,5]; track i) {
                <img [src]="'https://picsum.photos/seed/user' + i + '/100'" class="w-8 h-8 rounded-full border-2 border-emerald-900" alt="User">
              }
            </div>
          </div>
        </div>
      </div>

      <!-- Right Side: Signup Form -->
      <div class="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 bg-slate-50/30 overflow-hidden">
        <div class="w-full max-w-md animate-in fade-in slide-in-from-bottom duration-700">
          <!-- Mobile Logo -->
          <div class="lg:hidden flex flex-col items-center mb-8">
            <div class="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center shadow-xl mb-3">
              <mat-icon class="text-emerald-400 text-2xl h-auto w-auto">fingerprint</mat-icon>
            </div>
            <span class="text-xl font-display font-bold text-slate-900">Attendify</span>
          </div>

          <div class="bg-white rounded-[2rem] shadow-2xl shadow-slate-200/60 p-8 sm:p-10 border border-slate-100 relative overflow-hidden">
            <!-- Main Form Content -->
            <div [class.opacity-20]="showVerification()" class="transition-opacity duration-300">
              <div class="mb-6">
                <h1 class="text-3xl font-display font-bold text-slate-900 tracking-tight">Create Account</h1>
                <p class="text-slate-500 mt-2 text-base font-light">Join our community today.</p>
              </div>

              <form [formGroup]="signupForm" (ngSubmit)="onSendCode()" class="space-y-6">
                <!-- Name Field -->
                <div [class.animate-shake]="signupForm.get('name')?.invalid && signupForm.get('name')?.touched" class="relative pt-4">
                  <div class="relative group">
                    <mat-icon 
                      class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg transition-all duration-300 group-focus-within:text-emerald-600"
                    >person_outline</mat-icon>
                    <input 
                      id="name"
                      type="text" 
                      formControlName="name"
                      placeholder=" "
                      [class.border-red-500]="signupForm.get('name')?.invalid && signupForm.get('name')?.touched"
                      class="floating-label-input peer w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-medium text-sm"
                    />
                    <label 
                      for="name" 
                      class="absolute left-12 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-all duration-300 origin-left"
                    >Full Name</label>
                  </div>
                  @if (signupForm.get('name')?.invalid && signupForm.get('name')?.touched) {
                    <p class="text-red-500 text-[10px] mt-1 ml-1 flex items-center gap-1 font-semibold">
                      <mat-icon class="text-[10px] h-auto w-auto">error_outline</mat-icon>
                      Name is required
                    </p>
                  }
                </div>

                <!-- Email Field -->
                <div [class.animate-shake]="signupForm.get('email')?.invalid && signupForm.get('email')?.touched" class="relative pt-4">
                  <div class="relative group">
                    <mat-icon 
                      class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg transition-all duration-300 group-focus-within:text-emerald-600"
                    >mail_outline</mat-icon>
                    <input 
                      id="email"
                      type="email" 
                      formControlName="email"
                      placeholder=" "
                      [class.border-red-500]="signupForm.get('email')?.invalid && signupForm.get('email')?.touched"
                      class="floating-label-input peer w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-medium text-sm"
                    />
                    <label 
                      for="email" 
                      class="absolute left-12 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-all duration-300 origin-left"
                    >Email Address</label>
                  </div>
                  @if (signupForm.get('email')?.invalid && signupForm.get('email')?.touched) {
                    <p class="text-red-500 text-[10px] mt-1 ml-1 flex items-center gap-1 font-semibold">
                      <mat-icon class="text-[10px] h-auto w-auto">error_outline</mat-icon>
                      Invalid email address
                    </p>
                  }
                </div>

                <!-- Password Field -->
                <div [class.animate-shake]="signupForm.get('password')?.invalid && signupForm.get('password')?.touched" class="relative pt-4">
                  <div class="relative group">
                    <mat-icon 
                      class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg transition-all duration-300 group-focus-within:text-emerald-600"
                    >lock_outline</mat-icon>
                    <input 
                      id="password"
                      [type]="showPassword() ? 'text' : 'password'" 
                      formControlName="password"
                      placeholder=" "
                      autocomplete="new-password"
                      [class.border-red-500]="signupForm.get('password')?.invalid && signupForm.get('password')?.touched"
                      class="floating-label-input peer w-full pl-12 pr-14 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-medium text-sm"
                    />
                    <label 
                      for="password" 
                      class="absolute left-12 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-all duration-300 origin-left"
                    >Create Password</label>
                    <button 
                      type="button"
                      (click)="togglePassword()"
                      class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-600 transition-colors"
                    >
                      <mat-icon class="text-lg">{{ showPassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
                    </button>
                  </div>
                  @if (signupForm.get('password')?.invalid && signupForm.get('password')?.touched) {
                    <p class="text-red-500 text-[10px] mt-1 ml-1 flex items-center gap-1 font-semibold">
                      <mat-icon class="text-[10px] h-auto w-auto">error_outline</mat-icon>
                      Password must be at least 6 characters
                    </p>
                  }
                </div>

                <button 
                  type="submit"
                  [disabled]="signupForm.invalid || isLoading()"
                  class="btn-3d w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-3 mt-2"
                >
                  @if (isLoading()) {
                    <div class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span class="animate-pulse">Processing...</span>
                  } @else {
                    Create Free Account
                    <mat-icon class="text-emerald-400 text-lg">arrow_forward</mat-icon>
                  }
                </button>
              </form>

              <div class="relative my-6">
                <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-slate-100"></div></div>
                <div class="relative flex justify-center text-[10px]"><span class="px-3 bg-white text-slate-400 font-bold uppercase tracking-widest">or sign up with</span></div>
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
                Google
              </button>

              <p class="text-center mt-6 text-slate-500 text-xs font-medium">
                Already have an account? 
                <a routerLink="/login" class="text-emerald-600 font-bold hover:underline underline-offset-4">Sign in</a>
              </p>
            </div>

            <!-- Verification Overlay/Form -->
            @if (showVerification()) {
              <div 
                id="verification-form"
                class="absolute inset-0 z-10 bg-white/95 backdrop-blur-sm flex items-center justify-center p-8"
              >
                <div class="w-full text-center">
                  <div class="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <mat-icon class="text-3xl h-auto w-auto">mark_email_read</mat-icon>
                  </div>
                  <h2 class="text-2xl font-display font-bold text-slate-900 mb-2">Verify Email</h2>
                  <p class="text-slate-500 mb-8 text-sm leading-relaxed">We've sent a 4-digit code to <br><span class="font-semibold text-slate-900">{{ signupForm.get('email')?.value }}</span></p>
                  
                  <div class="flex justify-center gap-3 mb-8">
                    @for (i of [0,1,2,3]; track i) {
                      <input 
                        #codeInput
                        type="text" 
                        maxlength="1"
                        (input)="onCodeInput($event, i)"
                        (keydown.backspace)="onBackspace($event, i)"
                        class="w-12 h-14 text-center text-xl font-bold bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all"
                      />
                    }
                  </div>

                  <div class="space-y-4">
                    <p class="text-sm text-slate-500">
                      Didn't receive the code? 
                      <button (click)="onSendCode()" class="text-emerald-600 font-bold hover:underline">Resend</button>
                    </p>
                    <button 
                      (click)="cancelVerification()"
                      class="text-slate-400 text-xs font-medium hover:text-slate-600 transition-colors"
                    >
                      Change email address
                    </button>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SignUp {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  signupForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  isLoading = signal(false);
  showPassword = signal(false);
  showVerification = signal(false);
  verificationCode = signal(['', '', '', '']);

  @ViewChild('codeInput') codeInputs!: ElementRef<HTMLInputElement>[];

  togglePassword() {
    this.showPassword.update(v => !v);
  }

  onSendCode() {
    if (this.signupForm.valid) {
      this.isLoading.set(true);
      
      // Store user data in localStorage (Simulating a database)
      const userData = {
        name: this.signupForm.value.name,
        email: this.signupForm.value.email,
        password: this.signupForm.value.password
      };
      localStorage.setItem(`user_${userData.email}`, JSON.stringify(userData));

      console.log('Sending code to:', userData.email);
      
      // Simulate API call
      setTimeout(() => {
        this.isLoading.set(false);
        this.showVerification.set(true);
        
        // Small delay to let the DOM update before focusing
        setTimeout(() => {
          const inputs = document.querySelectorAll('#verification-form input');
          (inputs[0] as HTMLInputElement)?.focus();
        }, 100);
      }, 1500);
    }
  }

  onCodeInput(event: Event, index: number) {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    
    if (value) {
      const code = [...this.verificationCode()];
      code[index] = value;
      this.verificationCode.set(code);

      // Move to next input
      if (index < 3) {
        const nextInput = input.nextElementSibling as HTMLInputElement;
        nextInput?.focus();
      } else {
        // Last digit entered
        this.verifyCode();
      }
    }
  }

  onBackspace(event: Event, index: number) {
    const kbEvent = event as KeyboardEvent;
    const input = kbEvent.target as HTMLInputElement;
    if (kbEvent.key === 'Backspace' && !input.value && index > 0) {
      const prevInput = input.previousElementSibling as HTMLInputElement;
      prevInput?.focus();
    }
  }

  verifyCode() {
    const code = this.verificationCode().join('');
    if (code.length === 4) {
      console.log('Verifying code:', code);
      // Simulate verification
      setTimeout(() => {
        alert('Account verified successfully!');
        this.showVerification.set(false);
        this.router.navigate(['/login']);
      }, 800);
    }
  }

  cancelVerification() {
    this.showVerification.set(false);
    this.verificationCode.set(['', '', '', '']);
  }

  loginWithGoogle() {
    console.log('Google signup clicked');
    alert('Redirecting to Google signup...');
  }
}

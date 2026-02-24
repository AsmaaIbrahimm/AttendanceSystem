import { Component, signal, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-forgot-password',
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MatIconModule],
  template: `
    <div class="h-screen flex flex-col lg:flex-row bg-white overflow-hidden">
      <!-- Left Side: Immersive Visual -->
      <div class="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-8 text-white bg-gradient-to-br from-amber-900 via-orange-950 to-slate-900">
        <!-- Animated Background Shapes -->
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          <div class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-500/10 rounded-full blur-[120px] animate-pulse"></div>
          <div class="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-500/10 rounded-full blur-[120px] animate-pulse" style="animation-delay: 2s"></div>
        </div>
        
        <div class="relative z-10 animate-in fade-in slide-in-from-left duration-1000">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-10 h-10 bg-white/10 backdrop-blur-xl rounded-xl flex items-center justify-center border border-white/20 shadow-2xl">
              <mat-icon class="text-amber-400">fingerprint</mat-icon>
            </div>
            <span class="text-xl font-display font-bold tracking-tight">Attendify<span class="text-amber-400">.</span></span>
          </div>
          
          <h2 class="text-4xl font-display font-bold leading-[1.1] mb-4">
            Secure Your <br>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Digital Presence.</span>
          </h2>
          <p class="text-slate-300 text-base max-w-md leading-relaxed font-light">
            Don't worry, it happens to the best of us. We'll help you get back into your account safely and quickly.
          </p>
        </div>

        <!-- Visual: Security Illustration Concept -->
        <div class="relative z-10 animate-in zoom-in fade-in duration-1000 delay-300">
          <div class="bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 p-8 shadow-2xl max-w-sm text-center">
            <div class="w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-amber-500/40">
              <mat-icon class="text-white text-4xl h-auto w-auto">security</mat-icon>
            </div>
            <h3 class="text-xl font-bold mb-1">Account Recovery</h3>
            <p class="text-amber-300 text-xs mb-6">Multi-factor authentication enabled for your safety.</p>
            
            <div class="flex items-center justify-center gap-2">
              <div class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce"></div>
              <div class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" style="animation-delay: 0.2s"></div>
              <div class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" style="animation-delay: 0.4s"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Side: Forgot Password Form -->
      <div class="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 bg-slate-50/30 overflow-hidden">
        <div class="w-full max-w-md animate-in fade-in slide-in-from-bottom duration-700">
          <!-- Mobile Logo -->
          <div class="lg:hidden flex flex-col items-center mb-8">
            <div class="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center shadow-xl mb-3">
              <mat-icon class="text-amber-400 text-2xl h-auto w-auto">fingerprint</mat-icon>
            </div>
            <span class="text-xl font-display font-bold text-slate-900">Attendify</span>
          </div>

          <div class="bg-white rounded-[2rem] shadow-2xl shadow-slate-200/60 p-8 sm:p-10 border border-slate-100 relative overflow-hidden">
            <!-- Main Form Content -->
            <div [class.opacity-20]="showVerification()" class="transition-opacity duration-300">
              <div class="mb-6">
                <h1 class="text-3xl font-display font-bold text-slate-900 tracking-tight">Reset Password</h1>
                <p class="text-slate-500 mt-2 text-base font-light">Enter your email to receive a recovery code.</p>
              </div>

              <form [formGroup]="forgotForm" (ngSubmit)="onSendCode()" class="space-y-6">
                <!-- Email Field -->
                <div [class.animate-shake]="forgotForm.get('email')?.invalid && forgotForm.get('email')?.touched" class="relative pt-4">
                  <div class="relative group">
                    <mat-icon 
                      class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg transition-all duration-300 group-focus-within:text-amber-600"
                    >mail_outline</mat-icon>
                    <input 
                      id="email"
                      type="email" 
                      formControlName="email"
                      placeholder=" "
                      [class.border-red-500]="forgotForm.get('email')?.invalid && forgotForm.get('email')?.touched"
                      class="floating-label-input peer w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 outline-none transition-all font-medium text-sm"
                    />
                    <label 
                      for="email" 
                      class="absolute left-12 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-all duration-300 origin-left"
                    >Email Address</label>
                  </div>
                  @if (forgotForm.get('email')?.invalid && forgotForm.get('email')?.touched) {
                    <p class="text-red-500 text-[10px] mt-1 ml-1 flex items-center gap-1 font-semibold">
                      <mat-icon class="text-[10px] h-auto w-auto">error_outline</mat-icon>
                      Invalid email address
                    </p>
                  }
                </div>

                <button 
                  type="submit"
                  [disabled]="forgotForm.invalid || isLoading()"
                  class="btn-3d w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-3 mt-2"
                >
                  @if (isLoading()) {
                    <div class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span class="animate-pulse">Sending...</span>
                  } @else {
                    Send Recovery Code
                    <mat-icon class="text-amber-400 text-lg">send</mat-icon>
                  }
                </button>

                <div class="text-center pt-2">
                  <a routerLink="/login" class="text-xs font-bold text-slate-400 hover:text-amber-600 transition-colors flex items-center justify-center gap-2">
                    <mat-icon class="text-base h-auto w-auto">arrow_back</mat-icon>
                    Back to Sign In
                  </a>
                </div>
              </form>
            </div>

            <!-- Verification Overlay -->
            @if (showVerification()) {
              <div 
                id="verification-form"
                class="absolute inset-0 z-10 bg-white/95 backdrop-blur-sm flex items-center justify-center p-8"
              >
                <div class="w-full text-center">
                  <div class="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <mat-icon class="text-3xl h-auto w-auto">mark_email_read</mat-icon>
                  </div>
                  <h2 class="text-2xl font-display font-bold text-slate-900 mb-2">Check Your Email</h2>
                  <p class="text-slate-500 mb-8 text-sm leading-relaxed">We've sent a recovery code to <br><span class="font-semibold text-slate-900">{{ forgotForm.get('email')?.value }}</span></p>
                  
                  <div class="flex justify-center gap-3 mb-8">
                    @for (i of [0,1,2,3]; track i) {
                      <input 
                        #codeInput
                        type="text" 
                        maxlength="1"
                        (input)="onCodeInput($event, i)"
                        (keydown.backspace)="onBackspace($event, i)"
                        class="w-12 h-14 text-center text-xl font-bold bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all"
                      />
                    }
                  </div>

                  <div class="space-y-4">
                    <p class="text-sm text-slate-500">
                      Didn't receive the code? 
                      <button (click)="onSendCode()" class="text-amber-600 font-bold hover:underline">Resend</button>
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
export class ForgotPassword {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  forgotForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]]
  });

  isLoading = signal(false);
  showVerification = signal(false);
  verificationCode = signal(['', '', '', '']);

  onSendCode() {
    if (this.forgotForm.valid) {
      this.isLoading.set(true);
      setTimeout(() => {
        this.isLoading.set(false);
        this.showVerification.set(true);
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
      if (index < 3) {
        (input.nextElementSibling as HTMLInputElement)?.focus();
      } else {
        this.verifyCode();
      }
    }
  }

  onBackspace(event: Event, index: number) {
    const kbEvent = event as KeyboardEvent;
    const input = kbEvent.target as HTMLInputElement;
    if (kbEvent.key === 'Backspace' && !input.value && index > 0) {
      (input.previousElementSibling as HTMLInputElement)?.focus();
    }
  }

  verifyCode() {
    const code = this.verificationCode().join('');
    if (code.length === 4) {
      setTimeout(() => {
        this.router.navigate(['/reset-password'], { queryParams: { email: this.forgotForm.get('email')?.value } });
      }, 800);
    }
  }

  cancelVerification() {
    this.showVerification.set(false);
    this.verificationCode.set(['', '', '', '']);
  }
}

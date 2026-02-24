import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-reset-success',
  imports: [CommonModule, RouterLink, MatIconModule],
  template: `
    <div class="h-screen flex items-center justify-center p-6 bg-slate-50/30 overflow-hidden">
      <!-- Animated Background Shapes -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/5 rounded-full blur-[120px] animate-pulse"></div>
        <div class="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-teal-500/5 rounded-full blur-[120px] animate-pulse" style="animation-delay: 2s"></div>
      </div>

      <div class="w-full max-w-md animate-in zoom-in fade-in duration-700">
        <div class="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 p-10 sm:p-12 border border-slate-100 text-center relative overflow-hidden">
          <div class="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-emerald-500/40 animate-in bounce-in duration-1000">
            <mat-icon class="text-white text-5xl h-auto w-auto">check_circle</mat-icon>
          </div>
          
          <h1 class="text-4xl font-display font-bold text-slate-900 tracking-tight mb-4">Success!</h1>
          <p class="text-slate-500 text-lg font-light leading-relaxed mb-10">
            Your password has been updated successfully. You can now log in with your new credentials.
          </p>

          <button 
            routerLink="/login"
            class="w-full py-4.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl shadow-xl shadow-slate-200 transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-3"
          >
            Go to Sign In
            <mat-icon class="text-emerald-400">login</mat-icon>
          </button>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ResetSuccess {}

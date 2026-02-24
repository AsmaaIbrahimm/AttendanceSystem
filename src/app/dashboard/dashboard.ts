import { Component, signal, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

enum UserRole {
  ADMIN = 'Admin',
  TEACHER = 'Teacher',
  STUDENT = 'Student'
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatIconModule, FormsModule],
  template: `
    <div class="flex h-screen bg-slate-50 overflow-hidden font-sans" [class.admin-theme]="currentRole() === Role.ADMIN" [class.teacher-theme]="currentRole() === Role.TEACHER">
      <!-- Sidebar -->
      <aside 
        [class.translate-x-0]="isSidebarOpen()" 
        [class.-translate-x-full]="!isSidebarOpen()"
        [class]="'fixed inset-y-0 left-0 z-50 w-72 text-slate-300 flex flex-col transition-all duration-300 lg:relative lg:translate-x-0 border-r shadow-2xl lg:shadow-none ' + theme().sidebar + ' ' + theme().sidebarBorder"
      >
        <div class="p-8 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div [class]="'w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ' + theme().iconBg">
              <mat-icon class="text-white">fingerprint</mat-icon>
            </div>
            <span class="text-2xl font-display font-bold text-white tracking-tight">Attendify<span [class]="theme().accentText">.</span></span>
          </div>
          <button (click)="toggleSidebar()" class="lg:hidden p-2 hover:bg-white/10 rounded-lg">
            <mat-icon>close</mat-icon>
          </button>
        </div>

        <nav class="flex-1 px-6 space-y-2 mt-4 overflow-y-auto custom-scrollbar">
          <div class="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-4 mb-4">Main Navigation</div>
          
          <button [class]="'w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-white shadow-xl transition-all group ' + theme().activeNav">
            <mat-icon class="text-xl">dashboard</mat-icon>
            <span class="text-sm font-bold">Overview</span>
          </button>

          @if (currentRole() === Role.ADMIN) {
            <button (click)="currentView.set('overview')" [class]="'w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all group ' + (currentView() === 'overview' ? theme().activeNav : 'text-slate-400 hover:bg-white/5 hover:text-white')">
              <mat-icon class="text-xl">dashboard</mat-icon>
              <span class="text-sm font-bold">Overview</span>
            </button>
            <button class="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-white/5 hover:text-white transition-all text-slate-400 group">
              <mat-icon [class]="'text-xl transition-colors ' + theme().groupHoverText">group</mat-icon>
              <span class="text-sm font-bold">Students</span>
            </button>
            <button (click)="openAddTeacherModal()" class="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-white/5 hover:text-white transition-all text-slate-400 group">
              <mat-icon [class]="'text-xl transition-colors ' + theme().groupHoverText">person_add</mat-icon>
              <span class="text-sm font-bold">Add Teacher</span>
            </button>
            <button (click)="isTeachersListOpen.set(true)" class="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-white/5 hover:text-white transition-all text-slate-400 group">
              <mat-icon [class]="'text-xl transition-colors ' + theme().groupHoverText">school</mat-icon>
              <span class="text-sm font-bold">Teachers List</span>
            </button>
            <button class="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-white/5 hover:text-white transition-all text-slate-400 group">
              <mat-icon [class]="'text-xl transition-colors ' + theme().groupHoverText">devices</mat-icon>
              <span class="text-sm font-bold">Capture Devices</span>
            </button>
            <button (click)="isPermissionModalOpen.set(true)" class="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-white/5 hover:text-white transition-all text-slate-400 group">
              <mat-icon [class]="'text-xl transition-colors ' + theme().groupHoverText">security</mat-icon>
              <span class="text-sm font-bold">Role Permissions</span>
            </button>
          } @else if (currentRole() === Role.TEACHER) {
            <button (click)="currentView.set('overview')" [class]="'w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all group ' + (currentView() === 'overview' ? theme().activeNav : 'text-slate-400 hover:bg-white/5 hover:text-white')">
              <mat-icon class="text-xl">dashboard</mat-icon>
              <span class="text-sm font-bold">Overview</span>
            </button>
            <button class="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-white/5 hover:text-white transition-all text-slate-400 group">
              <mat-icon [class]="'text-xl transition-colors ' + theme().groupHoverText">groups</mat-icon>
              <span class="text-sm font-bold">My Students</span>
            </button>
            <button class="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-white/5 hover:text-white transition-all text-slate-400 group">
              <mat-icon [class]="'text-xl transition-colors ' + theme().groupHoverText">history</mat-icon>
              <span class="text-sm font-bold">Attendance History</span>
            </button>
          } @else {
            <button (click)="currentView.set('overview')" [class]="'w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all group ' + (currentView() === 'overview' ? theme().activeNav : 'text-slate-400 hover:bg-white/5 hover:text-white')">
              <mat-icon class="text-xl">dashboard</mat-icon>
              <span class="text-sm font-bold">My Dashboard</span>
            </button>
            <button class="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-white/5 hover:text-white transition-all text-slate-400 group">
              <mat-icon [class]="'text-xl transition-colors ' + theme().groupHoverText">event_note</mat-icon>
              <span class="text-sm font-bold">My Attendance</span>
            </button>
            <button class="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-white/5 hover:text-white transition-all text-slate-400 group">
              <mat-icon [class]="'text-xl transition-colors ' + theme().groupHoverText">grade</mat-icon>
              <span class="text-sm font-bold">My Grades</span>
            </button>
          }

          <div class="pt-8 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-4 mb-4">Administration</div>
          <button (click)="currentView.set('settings')" [class]="'w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all group ' + (currentView() === 'settings' ? theme().activeNav : 'text-slate-400 hover:bg-white/5 hover:text-white')">
            <mat-icon class="text-xl group-hover:text-indigo-400 transition-colors">settings</mat-icon>
            <span class="text-sm font-bold">Settings</span>
          </button>
          <button (click)="openSupport()" [class]="'w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all group ' + (currentView() === 'support' ? theme().activeNav : 'text-slate-400 hover:bg-white/5 hover:text-white')">
            <mat-icon class="text-xl group-hover:text-indigo-400 transition-colors">help_outline</mat-icon>
            <span class="text-sm font-bold">Support Center</span>
          </button>
        </nav>

        <div class="p-6 border-t border-slate-800 bg-slate-950/30">
          <div class="bg-white/5 rounded-2xl p-4 mb-4 border border-white/5">
            <div class="flex items-center gap-3 mb-2">
              <div [class]="'w-2 h-2 rounded-full ' + theme().statusDot"></div>
              <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Storage Used</span>
            </div>
            <div class="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              <div [class]="'h-full w-[65%] rounded-full ' + theme().activeNav"></div>
            </div>
            <p class="text-[10px] text-slate-500 mt-2 font-medium">6.5GB of 10GB used</p>
          </div>
          <button (click)="logout()" class="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-red-500/10 hover:text-red-500 transition-all text-slate-400 group">
            <mat-icon class="text-xl group-hover:rotate-12 transition-transform">logout</mat-icon>
            <span class="text-sm font-bold">Logout</span>
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <main 
        [class]="'flex-1 flex flex-col overflow-hidden relative transition-all duration-500 ' + (isDarkMode() ? 'bg-slate-950 text-slate-200' : 'bg-slate-50 text-slate-900') + ' ' + (fontSize() === 'Small' ? 'text-xs' : fontSize() === 'Large' ? 'text-lg' : 'text-base')"
      >
        <!-- Mobile Sidebar Overlay -->
        @if (isSidebarOpen()) {
          <div 
            (click)="toggleSidebar()" 
            (keydown.escape)="toggleSidebar()"
            role="button"
            tabindex="0"
            class="lg:hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 animate-in fade-in duration-300"
          ></div>
        }

        <!-- Header -->
        <header [class]="'h-20 backdrop-blur-md border-b flex items-center justify-between px-6 sm:px-10 z-30 sticky top-0 transition-all duration-500 ' + (isDarkMode() ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-slate-200')">
          <div class="flex items-center gap-4">
            <button (click)="toggleSidebar()" [class]="'lg:hidden p-2 rounded-xl transition-all ' + (isDarkMode() ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-600')">
              <mat-icon>menu</mat-icon>
            </button>
            <div class="hidden sm:block">
              <h1 [class]="'text-xl font-display font-bold tracking-tight ' + (isDarkMode() ? 'text-white' : 'text-slate-900')">{{ currentRole() }} Dashboard</h1>
              <p class="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Academic Year 2025/2026</p>
            </div>
          </div>

          <div class="flex items-center gap-6">
            <!-- Notifications -->
            <div class="relative">
              <button 
                (click)="isNotificationOpen.set(!isNotificationOpen())"
                class="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-600 transition-all relative group"
              >
                <mat-icon>notifications</mat-icon>
                @if (unreadNotificationsCount() > 0) {
                  <span class="absolute top-2 right-2 w-4 h-4 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center ring-2 ring-white animate-bounce">
                    {{ unreadNotificationsCount() }}
                  </span>
                }
              </button>

              <!-- Notifications Dropdown -->
              @if (isNotificationOpen()) {
                <div class="absolute right-0 mt-4 w-80 bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-[60] animate-in slide-in-from-top-2 duration-300">
                  <div class="p-5 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                    <h4 class="text-sm font-bold text-slate-900">Notifications</h4>
                    <button (click)="markAllRead()" class="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline">Mark all as read</button>
                  </div>
                  <div class="max-h-[400px] overflow-y-auto custom-scrollbar">
                    @for (n of notifications(); track n.id) {
                      <div [class]="'p-4 border-b border-slate-50 flex gap-4 hover:bg-slate-50 transition-all cursor-pointer ' + (n.read ? 'opacity-60' : 'bg-indigo-50/20')">
                        <div [class]="'w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ' + 
                          (n.type === 'error' ? 'bg-red-100 text-red-600' : 
                           n.type === 'warning' ? 'bg-amber-100 text-amber-600' : 
                           n.type === 'success' ? 'bg-emerald-100 text-emerald-600' : 'bg-indigo-100 text-indigo-600')">
                          <mat-icon class="text-lg">{{ n.icon }}</mat-icon>
                        </div>
                        <div>
                          <p class="text-xs font-bold text-slate-900">{{ n.title }}</p>
                          <p class="text-[10px] text-slate-500 mt-0.5 leading-relaxed">{{ n.desc }}</p>
                          <p class="text-[9px] text-slate-400 font-bold mt-1 uppercase">{{ n.time }}</p>
                        </div>
                      </div>
                    }
                  </div>
                  <div class="p-4 text-center">
                    <button class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] hover:text-slate-600">View All Notifications</button>
                  </div>
                </div>
              }
            </div>

            <!-- Role Switcher (For Demo) -->
            <div class="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button 
                (click)="setRole(Role.ADMIN)"
                [class.bg-white]="currentRole() === Role.ADMIN"
                [class.shadow-sm]="currentRole() === Role.ADMIN"
                [class.text-indigo-600]="currentRole() === Role.ADMIN"
                class="px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all"
              >Admin</button>
              <button 
                (click)="setRole(Role.TEACHER)"
                [class.bg-white]="currentRole() === Role.TEACHER"
                [class.shadow-sm]="currentRole() === Role.TEACHER"
                [class.text-emerald-600]="currentRole() === Role.TEACHER"
                class="px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all"
              >Teacher</button>
              <button 
                (click)="setRole(Role.STUDENT)"
                [class.bg-white]="currentRole() === Role.STUDENT"
                [class.shadow-sm]="currentRole() === Role.STUDENT"
                [class.text-sky-600]="currentRole() === Role.STUDENT"
                class="px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all"
              >Student</button>
            </div>

            <div class="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div class="text-right hidden sm:block">
                <p class="text-sm font-bold text-slate-900">Dr. Sarah Ahmed</p>
                <p class="text-[10px] text-slate-500 font-medium">{{ currentRole() }} Account</p>
              </div>
              <div class="w-10 h-10 rounded-full bg-slate-200 shadow-sm overflow-hidden border-2 border-white ring-2 ring-slate-100">
                <img src="https://picsum.photos/seed/sarah/100" class="w-full h-full object-cover" alt="Profile">
              </div>
            </div>
          </div>
        </header>

        <!-- Dashboard Content -->
        <div class="flex-1 overflow-y-auto p-8 custom-scrollbar">
          @if (currentView() === 'overview') {
            @if (currentRole() === Role.STUDENT) {
              <!-- Student Dashboard -->
              <div class="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <!-- Overview Cards -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <div [class]="'p-6 rounded-[2rem] border shadow-sm flex items-center gap-4 relative overflow-hidden group transition-all ' + (isDarkMode() ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100')">
                    <div [class]="'absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-50 group-hover:scale-150 transition-transform ' + (isDarkMode() ? 'bg-sky-900/30' : 'bg-sky-50')"></div>
                    <div [class]="'w-12 h-12 rounded-2xl flex items-center justify-center relative z-10 ' + (isDarkMode() ? 'bg-sky-900/50 text-sky-400' : 'bg-sky-100 text-sky-600')">
                      <mat-icon>person</mat-icon>
                    </div>
                    <div class="relative z-10">
                      <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Student Name</p>
                      <p [class]="'text-sm font-bold ' + (isDarkMode() ? 'text-white' : 'text-slate-900')">{{ studentProfile().name }}</p>
                    </div>
                  </div>
                  <div [class]="'p-6 rounded-[2rem] border shadow-sm flex items-center gap-4 relative overflow-hidden group transition-all ' + (isDarkMode() ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100')">
                    <div [class]="'absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-50 group-hover:scale-150 transition-transform ' + (isDarkMode() ? 'bg-emerald-900/30' : 'bg-emerald-50')"></div>
                    <div [class]="'w-12 h-12 rounded-2xl flex items-center justify-center relative z-10 ' + (isDarkMode() ? 'bg-emerald-900/50 text-emerald-400' : 'bg-emerald-100 text-emerald-600')">
                      <mat-icon>school</mat-icon>
                    </div>
                    <div class="relative z-10">
                      <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Department</p>
                      <p [class]="'text-sm font-bold ' + (isDarkMode() ? 'text-white' : 'text-slate-900')">{{ studentProfile().section }}</p>
                    </div>
                  </div>
                  <div [class]="'p-6 rounded-[2rem] border shadow-sm flex items-center gap-4 relative overflow-hidden group transition-all ' + (isDarkMode() ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100')">
                    <div [class]="'absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-50 group-hover:scale-150 transition-transform ' + (isDarkMode() ? 'bg-amber-900/30' : 'bg-amber-50')"></div>
                    <div [class]="'w-12 h-12 rounded-2xl flex items-center justify-center relative z-10 ' + (isDarkMode() ? 'bg-amber-900/50 text-amber-400' : 'bg-amber-100 text-amber-600')">
                      <mat-icon>event_available</mat-icon>
                    </div>
                    <div class="relative z-10">
                      <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Attendance</p>
                      <p [class]="'text-sm font-bold ' + (isDarkMode() ? 'text-white' : 'text-slate-900')">{{ studentProfile().attendance }}%</p>
                    </div>
                  </div>
                  <div [class]="'p-6 rounded-[2rem] border shadow-sm flex items-center gap-4 relative overflow-hidden group transition-all ' + (isDarkMode() ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100')">
                    <div [class]="'absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-50 group-hover:scale-150 transition-transform ' + (isDarkMode() ? 'bg-sky-900/30' : 'bg-sky-50')"></div>
                    <div [class]="'w-12 h-12 rounded-2xl flex items-center justify-center relative z-10 ' + (isDarkMode() ? 'bg-sky-900/50 text-sky-400' : 'bg-sky-100 text-sky-600')">
                      <mat-icon>grade</mat-icon>
                    </div>
                    <div class="relative z-10">
                      <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">General GPA</p>
                      <p [class]="'text-sm font-bold ' + (isDarkMode() ? 'text-white' : 'text-slate-900')">{{ studentProfile().gpa }}</p>
                    </div>
                  </div>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <!-- Main Content -->
                  <div class="lg:col-span-2 space-y-8">
                    <!-- Attendance Section -->
                    <div [class]="'p-8 rounded-[2.5rem] border shadow-sm transition-all ' + (isDarkMode() ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100')">
                      <div class="flex items-center justify-between mb-8">
                        <h3 [class]="'text-xl font-bold flex items-center gap-2 ' + (isDarkMode() ? 'text-white' : 'text-slate-900')">
                          <mat-icon [class]="theme().accentText">donut_large</mat-icon>
                          Attendance Overview
                        </h3>
                        <button (click)="isSupportChatOpen.set(true)" [class]="'flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ' + (isDarkMode() ? 'bg-sky-900/30 text-sky-400 hover:bg-sky-900/50' : 'bg-sky-50 text-sky-600 hover:bg-sky-100')">
                          <mat-icon class="text-sm">send</mat-icon>
                          Message Teacher
                        </button>
                      </div>

                      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div [class]="'flex flex-col items-center justify-center p-6 rounded-3xl border transition-all ' + (isDarkMode() ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100')">
                          <div class="relative w-40 h-40">
                            <svg class="w-full h-full" viewBox="0 0 100 100">
                              <circle [class]="(isDarkMode() ? 'text-slate-700' : 'text-slate-200') + ' stroke-current'" stroke-width="8" fill="transparent" r="40" cx="50" cy="50" />
                              <circle 
                                [class]="'stroke-current transition-all duration-1000 ' + 
                                  (studentProfile().attendance > 75 ? 'text-emerald-500' : 
                                   studentProfile().attendance >= 60 ? 'text-amber-500' : 'text-red-500')" 
                                stroke-width="8" 
                                stroke-linecap="round" 
                                fill="transparent" 
                                r="40" 
                                cx="50" 
                                cy="50" 
                                [attr.stroke-dasharray]="251.2"
                                [attr.stroke-dashoffset]="251.2 - (251.2 * studentProfile().attendance / 100)"
                                transform="rotate(-90 50 50)"
                              />
                            </svg>
                            <div class="absolute inset-0 flex flex-col items-center justify-center">
                              <span [class]="'text-3xl font-bold ' + (isDarkMode() ? 'text-white' : 'text-slate-900')">{{ studentProfile().attendance }}%</span>
                              <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Attendance</span>
                            </div>
                          </div>
                          <p class="mt-4 text-xs font-bold text-slate-500">Overall Commitment</p>
                        </div>

                        <div class="space-y-6">
                          <div>
                            <h4 class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Attendance Trend</h4>
                            <div class="h-20 flex items-end gap-1.5">
                              @for (val of studentAttendanceTrend(); track $index) {
                                <div 
                                  [class]="'flex-1 rounded-t-sm transition-all relative group ' + (isDarkMode() ? 'bg-sky-900/50 hover:bg-sky-500' : 'bg-sky-100 hover:bg-sky-500')"
                                  [style.height.%]="val"
                                >
                                  <div class="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[8px] px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    {{ val }}%
                                  </div>
                                </div>
                              }
                            </div>
                          </div>
                          
                          <div>
                            <h4 class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Daily Activity</h4>
                            <div class="grid grid-cols-7 gap-1">
                              @for (item of studentHeatmapData(); track item.day) {
                                <div 
                                  [class]="'aspect-square rounded-[2px] ' + 
                                    (item.level === 0 ? 'bg-slate-100' : 
                                     item.level === 1 ? 'bg-emerald-200' : 
                                     item.level === 2 ? 'bg-emerald-400' : 'bg-emerald-600')"
                                  [title]="'Day ' + item.day + ': ' + item.value + '%'"
                                ></div>
                              }
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Upcoming Sessions -->
                    <div class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                      <h3 class="text-xl font-bold text-slate-900 mb-8 flex items-center gap-2">
                        <mat-icon class="text-indigo-600">event_note</mat-icon>
                        Upcoming Sessions
                      </h3>
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        @for (session of studentUpcomingSessions(); track session.title) {
                          <div class="p-5 rounded-3xl bg-slate-50 border border-slate-100 hover:border-indigo-200 transition-all group">
                            <div class="flex items-center justify-between mb-4">
                              <div class="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-indigo-600 shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                <mat-icon>school</mat-icon>
                              </div>
                              <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">{{ session.time }}</span>
                            </div>
                            <h4 class="text-sm font-bold text-slate-900">{{ session.title }}</h4>
                            <p class="text-xs text-slate-500 mt-1">{{ session.room }} • {{ session.teacher }}</p>
                          </div>
                        }
                      </div>
                    </div>

                    <!-- Grades Table -->
                    <div class="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                      <div class="p-8 border-b border-slate-50 flex items-center justify-between">
                        <h3 class="text-xl font-bold text-slate-900 flex items-center gap-2">
                          <mat-icon class="text-sky-600">table_chart</mat-icon>
                          Detailed Grades & Attendance
                        </h3>
                        <button (click)="openSupport('attendance')" class="flex items-center gap-1 text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-700">
                          <mat-icon class="text-xs">help</mat-icon>
                          Grades Help
                        </button>
                      </div>
                      <div class="overflow-x-auto">
                        <table class="w-full text-left border-collapse">
                          <thead>
                            <tr class="bg-slate-50/50">
                              <th class="px-8 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Subject</th>
                              <th class="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">Total Sessions</th>
                              <th class="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center text-emerald-600">Present</th>
                              <th class="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center text-red-600">Absent</th>
                              <th class="px-8 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Percentage</th>
                            </tr>
                          </thead>
                          <tbody class="divide-y divide-slate-50">
                            @for (grade of studentGrades(); track grade.subject) {
                              <tr class="hover:bg-slate-50/50 transition-colors">
                                <td class="px-8 py-4 text-sm font-bold text-slate-900">{{ grade.subject }}</td>
                                <td class="px-6 py-4 text-sm font-bold text-slate-500 text-center">{{ grade.total }}</td>
                                <td class="px-6 py-4 text-sm font-bold text-emerald-600 text-center">{{ grade.present }}</td>
                                <td class="px-6 py-4 text-sm font-bold text-red-600 text-center">{{ grade.absent }}</td>
                                <td class="px-8 py-4 text-right">
                                  <span [class]="'px-3 py-1 rounded-full text-[10px] font-black ' + 
                                    (grade.percent > 75 ? 'bg-emerald-100 text-emerald-700' : 
                                     grade.percent >= 60 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700')">
                                    {{ grade.percent }}%
                                  </span>
                                </td>
                              </tr>
                            }
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  <!-- Right Sidebar -->
                  <div class="space-y-8">
                    <!-- Alerts & Badges -->
                    <div class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                      <h3 class="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                        <mat-icon class="text-amber-500">notifications_active</mat-icon>
                        Alerts & Notifications
                      </h3>
                      <div class="space-y-4">
                        @for (alert of studentAlerts(); track alert.text) {
                          <div [class]="'p-4 rounded-2xl border flex gap-3 ' + 
                            (alert.type === 'warning' ? 'bg-amber-50 border-amber-100 text-amber-900' : 'bg-sky-50 border-sky-100 text-sky-900')">
                            <mat-icon class="text-lg shrink-0">{{ alert.icon }}</mat-icon>
                            <p class="text-xs font-medium leading-relaxed">{{ alert.text }}</p>
                          </div>
                        }
                      </div>
                      
                      <div class="mt-8 pt-8 border-t border-slate-50">
                        <h4 class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">My Achievements</h4>
                        <div class="flex flex-wrap gap-3">
                          <div class="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shadow-sm" title="Perfect Attendance Week">
                            <mat-icon>workspace_premium</mat-icon>
                          </div>
                          <div class="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center shadow-sm" title="Top Performer">
                            <mat-icon>military_tech</mat-icon>
                          </div>
                          <div class="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-sm" title="Early Bird">
                            <mat-icon>schedule</mat-icon>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Quick Contact -->
                    <div class="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl shadow-slate-900/20">
                      <h3 class="text-lg font-bold mb-2">Need Help?</h3>
                      <p class="text-slate-400 text-xs mb-6 leading-relaxed">If you have questions about your attendance or grades, contact your academic advisor.</p>
                      <button (click)="contactSupport()" class="w-full py-3 bg-white text-slate-900 font-bold rounded-xl text-xs hover:bg-slate-100 transition-all uppercase tracking-widest">
                        Contact Support
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            } @else {
              <!-- Admin & Teacher Overview -->
              <!-- Welcome Section -->
              <div class="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 class="text-3xl font-display font-bold text-slate-900 tracking-tight">Welcome back, {{ currentRole() === Role.ADMIN ? 'Sarah' : 'Dr. Sarah' }}!</h2>
                  <p class="text-slate-500 mt-1">Here's what's happening in your institution today.</p>
                </div>
                <div class="flex items-center gap-3">
                  @if (currentRole() === Role.ADMIN) {
                    <button (click)="openAddModal()" [class]="'flex items-center gap-2 px-4 py-2.5 text-white rounded-xl font-bold text-sm shadow-lg transition-all ' + theme().button">
                      <mat-icon class="text-lg">person_add</mat-icon>
                      Add New Student
                    </button>
                    <button (click)="exportData()" class="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-50 transition-all">
                      <mat-icon class="text-lg">download</mat-icon>
                      Export CSV
                    </button>
                  } @else {
                    @if (permissions().canAddManualEntries) {
                      <button (click)="isManualAttendanceModalOpen.set(true)" [class]="'flex items-center gap-2 px-4 py-2.5 text-white rounded-xl font-bold text-sm shadow-lg transition-all ' + theme().button">
                        <mat-icon class="text-lg">edit</mat-icon>
                        Manual Attendance
                      </button>
                    }
                  }
                </div>
              </div>

          <!-- AI Insights & Heatmap Section -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <!-- AI Insights -->
            <div class="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden">
              <div class="absolute top-0 right-0 p-8 opacity-5">
                <mat-icon class="text-8xl">psychology</mat-icon>
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <mat-icon class="text-indigo-600">auto_awesome</mat-icon>
                AI Attendance Insights
              </h3>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                @for (insight of aiInsights(); track insight.text) {
                  <div [class]="'p-4 rounded-2xl border flex flex-col gap-3 transition-all hover:scale-[1.02] ' + 
                    (insight.type === 'warning' ? 'bg-amber-50 border-amber-100 text-amber-900' : 
                     insight.type === 'error' ? 'bg-red-50 border-red-100 text-red-900' : 'bg-indigo-50 border-indigo-100 text-indigo-900')">
                    <mat-icon class="text-xl">{{ insight.icon }}</mat-icon>
                    <p class="text-xs font-medium leading-relaxed">{{ insight.text }}</p>
                  </div>
                }
              </div>
            </div>

            <!-- Heatmap -->
            <div class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
              <h3 class="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <mat-icon class="text-emerald-600">grid_view</mat-icon>
                Attendance Heatmap
              </h3>
              <div class="grid grid-cols-7 gap-1.5">
                @for (item of heatmapData(); track item.day) {
                  <div 
                    [class]="'aspect-square rounded-sm transition-all hover:scale-125 cursor-help ' + 
                      (item.level === 0 ? 'bg-slate-100' : 
                       item.level === 1 ? 'bg-emerald-200' : 
                       item.level === 2 ? 'bg-emerald-400' : 'bg-emerald-600')"
                    [title]="'Day ' + item.day + ': ' + item.value + '% Attendance'"
                  ></div>
                }
              </div>
              <div class="mt-4 flex items-center justify-between text-[8px] font-black text-slate-400 uppercase tracking-widest">
                <span>Less</span>
                <div class="flex gap-1">
                  <div class="w-2 h-2 rounded-sm bg-slate-100"></div>
                  <div class="w-2 h-2 rounded-sm bg-emerald-200"></div>
                  <div class="w-2 h-2 rounded-sm bg-emerald-400"></div>
                  <div class="w-2 h-2 rounded-sm bg-emerald-600"></div>
                </div>
                <span>More</span>
              </div>
            </div>
          </div>

          <!-- Admin Analytics Section -->
          @if (currentRole() === Role.ADMIN) {
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
                <div class="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <mat-icon>verified</mat-icon>
                </div>
                <div>
                  <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Best Subject</p>
                  <p class="text-sm font-bold text-slate-900">{{ adminAnalytics().bestSubject.name }} ({{ adminAnalytics().bestSubject.commitment }})</p>
                </div>
              </div>
              <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
                <div class="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center">
                  <mat-icon>report_problem</mat-icon>
                </div>
                <div>
                  <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Worst Room</p>
                  <p class="text-sm font-bold text-slate-900">{{ adminAnalytics().worstRoom.name }} ({{ adminAnalytics().worstRoom.issue }})</p>
                </div>
              </div>
              <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
                <div class="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                  <mat-icon>stars</mat-icon>
                </div>
                <div>
                  <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Top Teacher</p>
                  <p class="text-sm font-bold text-slate-900">{{ adminAnalytics().topTeacher.name }} ({{ adminAnalytics().topTeacher.regularity }})</p>
                </div>
              </div>
            </div>
          }

          <!-- Admin Charts Section -->
          @if (currentRole() === Role.ADMIN) {
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                <div class="flex items-center justify-between mb-8">
                  <h3 class="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <mat-icon class="text-indigo-600">trending_up</mat-icon>
                    Attendance Trends
                  </h3>
                  <select class="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-bold text-slate-600 outline-none">
                    <option>Last 7 Days</option>
                    <option>Last 30 Days</option>
                  </select>
                </div>
                <div class="h-48 flex items-end gap-2 relative">
                  <!-- Target Line -->
                  <div class="absolute top-[15%] left-0 right-0 border-t border-dashed border-slate-200 z-0">
                    <span class="absolute -top-2 right-0 text-[8px] font-black text-slate-400 uppercase tracking-widest bg-white px-1">Goal: 85%</span>
                  </div>
                  
                  @for (val of [45, 68, 52, 89, 74, 91, 85]; track $index) {
                    <div class="flex-1 flex flex-col items-center gap-2 group z-10">
                      <div 
                        class="w-full bg-indigo-100 rounded-t-lg transition-all duration-500 group-hover:bg-indigo-500 relative" 
                        [style.height.%]="val"
                      >
                        <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                          {{ val }}%
                        </div>
                      </div>
                      <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Day {{ $index + 1 }}</span>
                    </div>
                  }
                </div>
              </div>

              <div class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                <h3 class="text-lg font-bold text-slate-900 mb-8 flex items-center gap-2">
                  <mat-icon class="text-purple-600">pie_chart</mat-icon>
                  Department Distribution
                </h3>
                <div class="flex items-center gap-8">
                  <div class="w-32 h-32 rounded-full border-[12px] border-indigo-500 border-t-purple-500 border-l-sky-500 relative">
                    <div class="absolute inset-0 flex items-center justify-center flex-col">
                      <span class="text-xl font-bold">2.8k</span>
                      <span class="text-[8px] text-slate-400 uppercase font-black">Total</span>
                    </div>
                  </div>
                  <div class="space-y-3 flex-1">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-2 h-2 rounded-full bg-indigo-500"></div>
                        <span class="text-xs font-bold text-slate-600">CS Dept</span>
                      </div>
                      <span class="text-xs font-black">45%</span>
                    </div>
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-2 h-2 rounded-full bg-purple-500"></div>
                        <span class="text-xs font-bold text-slate-600">Engineering</span>
                      </div>
                      <span class="text-xs font-black">30%</span>
                    </div>
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-2 h-2 rounded-full bg-sky-500"></div>
                        <span class="text-xs font-bold text-slate-600">IT Dept</span>
                      </div>
                      <span class="text-xs font-black">25%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }

          <!-- Stats Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            @for (stat of stats(); track stat.label) {
              <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
                <div class="absolute top-0 right-0 p-2 opacity-5 group-hover:opacity-10 transition-opacity">
                  <mat-icon class="text-6xl">{{ stat.icon }}</mat-icon>
                </div>
                <div class="flex items-center justify-between mb-4">
                  <div [class]="'w-12 h-12 rounded-2xl flex items-center justify-center ' + stat.color">
                    <mat-icon class="text-white">{{ stat.icon }}</mat-icon>
                  </div>
                  <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">{{ stat.trend }}</span>
                </div>
                <h3 class="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{{ stat.label }}</h3>
                <p class="text-2xl font-display font-bold text-slate-900">{{ stat.value }}</p>
              </div>
            }
          </div>

          <!-- Info Banner -->
          <div [class]="'mb-8 p-6 border rounded-3xl flex flex-col md:flex-row items-center gap-6 relative overflow-hidden ' + theme().bannerBg + ' ' + theme().bannerBorder">
            <div [class]="'absolute top-[-20%] left-[-5%] w-40 h-40 rounded-full blur-3xl ' + theme().bannerBlur"></div>
            <div class="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm shrink-0 relative z-10">
              <mat-icon [class]="'text-3xl h-auto w-auto ' + theme().accentText">info</mat-icon>
            </div>
            <div class="relative z-10">
              <h4 [class]="'font-bold ' + theme().bannerTitle">Smart Attendance Management System</h4>
              <p [class]="'text-sm mt-1 leading-relaxed ' + theme().bannerDesc">
                {{ currentRole() === Role.ADMIN ? 
                  'As an Admin, you have full control over students, teachers, and devices. Ensure you review attendance logs regularly.' : 
                  'As a Teacher, you can monitor your assigned students and log attendance manually if necessary.' }}
              </p>
            </div>
          </div>

          <!-- Role Capabilities Guide -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group">
              <div class="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
              <div class="relative z-10">
                <div class="flex items-center gap-4 mb-6">
                  <div class="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
                    <mat-icon class="text-white">admin_panel_settings</mat-icon>
                  </div>
                  <h3 class="text-xl font-bold text-slate-900">Admin Capabilities</h3>
                </div>
                <ul class="space-y-3">
                  <li class="flex items-start gap-3 text-sm text-slate-600">
                    <mat-icon class="text-indigo-500 text-lg shrink-0">check_circle</mat-icon>
                    <span>Bulk add, update, or delete students.</span>
                  </li>
                  <li class="flex items-start gap-3 text-sm text-slate-600">
                    <mat-icon class="text-indigo-500 text-lg shrink-0">check_circle</mat-icon>
                    <span>Assign students to specific lectures and sections.</span>
                  </li>
                  <li class="flex items-start gap-3 text-sm text-slate-600">
                    <mat-icon class="text-indigo-500 text-lg shrink-0">check_circle</mat-icon>
                    <span>Add new teachers and assign them to lectures.</span>
                  </li>
                  <li class="flex items-start gap-3 text-sm text-slate-600">
                    <mat-icon class="text-indigo-500 text-lg shrink-0">check_circle</mat-icon>
                    <span>Monitor and manage attendance capture devices.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group">
              <div class="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
              <div class="relative z-10">
                <div class="flex items-center gap-4 mb-6">
                  <div class="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-600/20">
                    <mat-icon class="text-white">assignment_ind</mat-icon>
                  </div>
                  <h3 class="text-xl font-bold text-slate-900">Teacher Capabilities</h3>
                </div>
                <ul class="space-y-3">
                  <li class="flex items-start gap-3 text-sm text-slate-600">
                    <mat-icon class="text-emerald-500 text-lg shrink-0">check_circle</mat-icon>
                    <span>View assigned students and their attendance history.</span>
                  </li>
                  <li class="flex items-start gap-3 text-sm text-slate-600">
                    <mat-icon class="text-emerald-500 text-lg shrink-0">check_circle</mat-icon>
                    <span>View attendance percentage for each student.</span>
                  </li>
                  <li class="flex items-start gap-3 text-sm text-slate-600">
                    <mat-icon class="text-emerald-500 text-lg shrink-0">check_circle</mat-icon>
                    <span>Log attendance manually in case of device failure.</span>
                  </li>
                  <li class="flex items-start gap-3 text-sm text-slate-600">
                    <mat-icon class="text-emerald-500 text-lg shrink-0">check_circle</mat-icon>
                    <span>Access data and analytics for assigned groups.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Main Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column: Tables/Lists -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Students List -->
              <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div class="p-6 border-b border-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div class="flex items-center gap-4">
                    <h3 class="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <mat-icon class="text-indigo-600">people</mat-icon>
                      {{ currentRole() === Role.ADMIN ? 'All Students' : 'My Students' }}
                    </h3>
                    @if (selectedStudentIds().size > 0 && currentRole() === Role.ADMIN) {
                      <button (click)="deleteSelectedStudents()" class="flex items-center gap-2 px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-all">
                        <mat-icon class="text-sm">delete</mat-icon>
                        Delete Selected ({{ selectedStudentIds().size }})
                      </button>
                    }
                  </div>
                  <div class="relative">
                    <mat-icon class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</mat-icon>
                    <input 
                      type="text" 
                      [value]="searchQuery()"
                      (input)="searchQuery.set($any($event.target).value)"
                      placeholder="Search by name, ID or section..." 
                      class="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs outline-none focus:border-indigo-500 transition-all w-full sm:w-64"
                    >
                  </div>
                </div>
                <div class="overflow-x-auto">
                  <table class="w-full text-left border-collapse">
                    <thead>
                      <tr class="bg-slate-50/50">
                        @if (currentRole() === Role.ADMIN) {
                          <th class="px-6 py-4 w-10">
                            <input 
                              type="checkbox" 
                              (change)="toggleSelectAll()"
                              [checked]="isAllSelected()"
                              class="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                            >
                          </th>
                        }
                        <th class="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Student</th>
                        <th class="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">ID</th>
                        <th class="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Section</th>
                        <th class="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Attendance</th>
                        <th class="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50">
                      @for (student of filteredStudents(); track student.id) {
                        <tr class="hover:bg-slate-50/50 transition-colors group">
                          @if (currentRole() === Role.ADMIN) {
                            <td class="px-6 py-4">
                              <input 
                                type="checkbox" 
                                [checked]="selectedStudentIds().has(student.id)"
                                (change)="toggleSelectStudent(student.id)"
                                class="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                              >
                            </td>
                          }
                          <td class="px-6 py-4">
                            <div class="flex items-center gap-3">
                              <img [src]="student.avatar" class="w-8 h-8 rounded-full object-cover shadow-sm" alt="">
                              <span class="text-sm font-bold text-slate-900">{{ student.name }}</span>
                            </div>
                          </td>
                          <td class="px-6 py-4 text-xs font-mono text-slate-500">{{ student.id }}</td>
                          <td class="px-6 py-4">
                            <span class="px-2 py-1 bg-slate-100 text-slate-600 rounded-md text-[10px] font-bold">{{ student.section }}</span>
                          </td>
                          <td class="px-6 py-4">
                            <div class="flex items-center gap-2">
                              <div class="flex-1 h-1.5 w-24 bg-slate-100 rounded-full overflow-hidden">
                                <div [style.width.%]="student.attendance" [class]="'h-full rounded-full ' + (student.attendance > 80 ? 'bg-emerald-500' : 'bg-amber-500')"></div>
                              </div>
                              <span class="text-xs font-bold text-slate-700">{{ student.attendance }}%</span>
                            </div>
                            @if (student.consecutiveAbsences >= 3) {
                              <span class="mt-1 inline-flex items-center gap-1 text-[9px] font-black text-red-600 uppercase tracking-widest animate-pulse">
                                <mat-icon class="text-[10px] h-auto w-auto">warning</mat-icon>
                                Needs Attention
                              </span>
                            }
                          </td>
                          <td class="px-6 py-4 text-right">
                            <div class="flex items-center justify-end gap-2">
                              @if (currentRole() === Role.ADMIN) {
                                <button (click)="viewHistory(student)" class="p-2 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 rounded-lg transition-all" title="View History">
                                  <mat-icon class="text-lg">history</mat-icon>
                                </button>
                              }
                              @if (currentRole() === Role.ADMIN || permissions().canEditAttendance) {
                                <button (click)="openEditModal(student)" class="p-2 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 rounded-lg transition-all">
                                  <mat-icon class="text-lg">edit</mat-icon>
                                </button>
                              }
                              @if (currentRole() === Role.ADMIN) {
                                <button (click)="deleteStudent(student.id)" class="p-2 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-lg transition-all">
                                  <mat-icon class="text-lg">delete_outline</mat-icon>
                                </button>
                              }
                            </div>
                          </td>
                        </tr>
                      } @empty {
                        <tr>
                          <td [attr.colspan]="currentRole() === Role.ADMIN ? 6 : 5" class="px-6 py-12 text-center">
                            <div class="flex flex-col items-center gap-3 text-slate-400">
                              <mat-icon class="text-4xl">search_off</mat-icon>
                              <p class="text-sm font-medium">No students found matching your search.</p>
                            </div>
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              </div>
              <!-- Recent Activity Feed (LinkedIn Style) -->
              <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden mt-8">
                <div class="p-6 border-b border-slate-50 flex items-center justify-between">
                  <h3 class="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <mat-icon class="text-indigo-600">rss_feed</mat-icon>
                    Recent Activity Feed
                  </h3>
                  <button class="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-indigo-600">View All</button>
                </div>
                <div class="p-6 space-y-6">
                  @for (activity of activityFeed(); track activity.id) {
                    <div class="flex gap-4 group">
                      <div [class]="'w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-110 ' + activity.color">
                        <mat-icon>{{ activity.icon }}</mat-icon>
                      </div>
                      <div class="flex-1">
                        <div class="flex items-center justify-between">
                          <p class="text-sm font-bold text-slate-900">{{ activity.user }}</p>
                          <span class="text-[10px] font-medium text-slate-400">{{ activity.time }}</span>
                        </div>
                        <p class="text-xs text-slate-600 mt-1">{{ activity.action }}</p>
                        <div class="mt-3 flex items-center gap-4">
                          <button class="flex items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-indigo-600">
                            <mat-icon class="text-xs">thumb_up</mat-icon> Like
                          </button>
                          <button class="flex items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-indigo-600">
                            <mat-icon class="text-xs">comment</mat-icon> Comment
                          </button>
                        </div>
                      </div>
                    </div>
                  }
                </div>
              </div>
            </div>

            <!-- Right Column: Sidebar Widgets -->
            <div class="space-y-8">
              <!-- Today's Session Status (Teacher Only) -->
              @if (currentRole() === Role.TEACHER) {
                <div class="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 relative overflow-hidden group">
                  <div class="absolute top-0 right-0 p-4 opacity-5 group-hover:rotate-12 transition-transform">
                    <mat-icon class="text-6xl">school</mat-icon>
                  </div>
                  <h3 class="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <mat-icon class="text-emerald-600">play_circle</mat-icon>
                    Today's Session Status
                  </h3>
                  <div class="p-5 rounded-2xl bg-emerald-50 border border-emerald-100 mb-6">
                    <div class="flex items-center justify-between mb-4">
                      <span [class]="'px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ' + 
                        (currentSession().status === 'Started' ? 'bg-emerald-500 text-white animate-pulse' : 'bg-slate-200 text-slate-600')">
                        {{ currentSession().status }}
                      </span>
                      <div class="flex items-center gap-2">
                        <div class="w-2 h-2 rounded-full bg-emerald-500"></div>
                        <span class="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Device: {{ currentSession().deviceStatus }}</span>
                      </div>
                    </div>
                    <h4 class="text-lg font-bold text-slate-900">{{ currentSession().title }}</h4>
                    <p class="text-xs text-slate-500 mt-1">{{ currentSession().room }} • Starts at {{ currentSession().startTime }}</p>
                  </div>
                  <button (click)="isManualAttendanceModalOpen.set(true)" class="w-full py-3.5 bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2">
                    <mat-icon class="text-lg">how_to_reg</mat-icon>
                    Quick Mark Attendance
                  </button>
                </div>

                <!-- Top & At-Risk Students Widget -->
                <div class="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
                  <h3 class="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <mat-icon class="text-indigo-600">insights</mat-icon>
                    Student Performance
                  </h3>
                  
                  <div class="space-y-8">
                    <!-- Top 3 -->
                    <div>
                      <div class="flex items-center justify-between mb-4">
                        <h4 class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Top 3 Students 🟢</h4>
                      </div>
                      <div class="space-y-3">
                        @for (student of topStudents(); track student.id) {
                          <div class="flex items-center justify-between p-3 rounded-xl bg-emerald-50/50 border border-emerald-100/50">
                            <div class="flex items-center gap-3">
                              <img [src]="student.avatar" class="w-8 h-8 rounded-full object-cover" alt="">
                              <span class="text-xs font-bold text-slate-900">{{ student.name }}</span>
                            </div>
                            <span class="text-xs font-black text-emerald-600">{{ student.attendance }}%</span>
                          </div>
                        }
                      </div>
                    </div>

                    <!-- At Risk -->
                    <div>
                      <div class="flex items-center justify-between mb-4">
                        <h4 class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">At Risk Students 🔴</h4>
                      </div>
                      <div class="space-y-3">
                        @for (student of atRiskStudents().slice(0, 3); track student.id) {
                          <div class="flex items-center justify-between p-3 rounded-xl bg-red-50/50 border border-red-100/50">
                            <div class="flex items-center gap-3">
                              <img [src]="student.avatar" class="w-8 h-8 rounded-full object-cover" alt="">
                              <span class="text-xs font-bold text-slate-900">{{ student.name }}</span>
                            </div>
                            <span class="text-xs font-black text-red-600">{{ student.attendance }}%</span>
                          </div>
                        }
                      </div>
                    </div>
                  </div>
                </div>
              }
              <!-- System Health (Admin Only) -->
              @if (currentRole() === Role.ADMIN) {
                <div class="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                  <h3 class="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <mat-icon class="text-indigo-600">analytics</mat-icon>
                    System Health
                  </h3>
                  @if (currentRole() === Role.ADMIN || permissions().canViewAnalytics) {
                    <div class="space-y-6">
                      <div>
                        <div class="flex items-center justify-between mb-2">
                          <span class="text-xs font-bold text-slate-600">Server Load</span>
                          <span class="text-xs font-bold text-emerald-500">Normal</span>
                        </div>
                        <div class="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div class="h-full w-[24%] bg-emerald-500 rounded-full"></div>
                        </div>
                      </div>
                      <div>
                        <div class="flex items-center justify-between mb-2">
                          <span class="text-xs font-bold text-slate-600">Database Sync</span>
                          <span class="text-xs font-bold text-indigo-500">99.9%</span>
                        </div>
                        <div class="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div class="h-full w-[99%] bg-indigo-500 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  } @else {
                    <div class="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                      <mat-icon class="text-slate-300 text-4xl mb-2">lock</mat-icon>
                      <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Analytics Restricted</p>
                    </div>
                  }
                </div>
              }

              <!-- Today's Sessions (Teacher Only) -->
              @if (currentRole() === Role.TEACHER) {
                <div class="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                  <h3 class="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <mat-icon class="text-emerald-600">event_available</mat-icon>
                    Today's Sessions
                  </h3>
                  <div class="space-y-4">
                    @for (session of sessions(); track session.time) {
                      <div class="p-4 rounded-2xl border border-slate-50 bg-slate-50/30">
                        <div class="flex items-center justify-between mb-2">
                          <span class="text-[10px] font-black text-emerald-600 uppercase tracking-widest">{{ session.time }}</span>
                          <span [class]="'px-2 py-0.5 rounded-full text-[9px] font-bold ' + (session.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700')">
                            {{ session.status }}
                          </span>
                        </div>
                        <p class="text-sm font-bold text-slate-900">{{ session.title }}</p>
                        <p class="text-xs text-slate-500 mt-1">{{ session.room }} • {{ session.students }} Students</p>
                      </div>
                    }
                  </div>
                </div>
              }

              <!-- Capture Devices (Admin Only) -->
              @if (currentRole() === Role.ADMIN) {
                <div class="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                  <div class="flex items-center justify-between mb-6">
                    <h3 class="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <mat-icon class="text-indigo-600">devices</mat-icon>
                      Capture Devices
                    </h3>
                    <button (click)="openSupport('device')" class="flex items-center gap-1 text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-700">
                      <mat-icon class="text-xs">help</mat-icon>
                      Device Help
                    </button>
                  </div>
                  <div class="space-y-4">
                    @for (device of devices(); track device.name) {
                      <div class="p-4 rounded-2xl border border-slate-50 bg-slate-50/30 flex items-center justify-between">
                        <div class="flex items-center gap-3">
                          <div [class]="'w-10 h-10 rounded-xl flex items-center justify-center ' + (device.status === 'Online' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-red-500/10 text-red-600')">
                            <mat-icon>{{ device.status === 'Online' ? 'sensors' : 'sensors_off' }}</mat-icon>
                          </div>
                          <div>
                            <p class="text-sm font-bold text-slate-900">{{ device.name }}</p>
                            <p class="text-[10px] text-slate-500 font-medium">{{ device.location }}</p>
                          </div>
                        </div>
                        <span [class]="'text-[9px] font-black uppercase tracking-widest ' + (device.status === 'Online' ? 'text-emerald-500' : 'text-red-500')">
                          {{ device.status }}
                        </span>
                      </div>
                    }
                  </div>
                  <button (click)="manageDevices()" class="w-full mt-6 py-3 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold rounded-xl text-xs transition-all uppercase tracking-widest">
                    Manage Devices
                  </button>
                </div>
              }

              <!-- Recent Activity -->
              <div class="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
                <h3 class="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <mat-icon class="text-indigo-600">history</mat-icon>
                  Recent Activity
                </h3>
                <div class="space-y-6">
                  @for (activity of activities(); track activity.id) {
                    <div class="flex gap-4 relative">
                      @if (!$last) {
                        <div class="absolute left-5 top-10 bottom-[-24px] w-px bg-slate-100"></div>
                      }
                      <div class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0 z-10">
                        <mat-icon class="text-slate-500 text-sm">{{ activity.icon }}</mat-icon>
                      </div>
                      <div>
                        <p class="text-sm font-bold text-slate-900">{{ activity.title }}</p>
                        <p class="text-xs text-slate-500 mt-0.5">{{ activity.desc }}</p>
                        <p class="text-[10px] text-slate-400 font-medium mt-1">{{ activity.time }}</p>
                      </div>
                    </div>
                  }
                </div>
              </div>

              <!-- Quick Actions Card -->
              <div class="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-6 text-white shadow-xl shadow-indigo-500/20 relative overflow-hidden">
                <div class="absolute top-[-20%] right-[-20%] w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                <h3 class="text-xl font-bold mb-2 relative z-10">Need Help?</h3>
                <p class="text-indigo-100 text-xs mb-6 relative z-10 leading-relaxed">Check our documentation or contact support for any technical issues with the attendance system.</p>
                <button (click)="contactSupport()" class="w-full py-3 bg-white text-indigo-600 font-bold rounded-xl text-sm shadow-lg hover:bg-indigo-50 transition-all relative z-10">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        }
      } @else if (currentView() === 'settings') {
          <!-- Settings Page -->
          <div class="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div class="flex items-center justify-between mb-8">
              <div>
                <h2 class="text-3xl font-display font-bold text-slate-900 tracking-tight">Settings</h2>
                <p class="text-slate-500 mt-1">Manage your account preferences and security settings.</p>
              </div>
              @if (hasUnsavedChanges()) {
                <div class="flex items-center gap-4 animate-in slide-in-from-right-4">
                  <span class="text-xs font-bold text-amber-600 flex items-center gap-1">
                    <mat-icon class="text-sm">error_outline</mat-icon>
                    Unsaved Changes
                  </span>
                  <button 
                    (click)="saveSettings()"
                    [disabled]="isSavingSettings()"
                    class="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center gap-2"
                  >
                    @if (isSavingSettings()) {
                      <div class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    } @else {
                      <mat-icon class="text-sm">save</mat-icon>
                    }
                    Save Changes
                  </button>
                </div>
              }
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <!-- Settings Navigation -->
              <div class="lg:col-span-1 space-y-4">
                <div class="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm space-y-1">
                  <button class="w-full flex items-center gap-3 px-4 py-3 bg-indigo-50 text-indigo-600 rounded-2xl font-bold text-sm transition-all">
                    <mat-icon>person</mat-icon>
                    Profile Settings
                  </button>
                  <button class="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-2xl font-bold text-sm transition-all">
                    <mat-icon>security</mat-icon>
                    Account & Security
                  </button>
                  <button class="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-2xl font-bold text-sm transition-all">
                    <mat-icon>notifications</mat-icon>
                    Notifications
                  </button>
                  <button class="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-2xl font-bold text-sm transition-all">
                    <mat-icon>palette</mat-icon>
                    Appearance
                  </button>
                </div>

                <!-- Status Card -->
                <div class="bg-indigo-600 p-6 rounded-3xl text-white shadow-xl shadow-indigo-600/20 relative overflow-hidden">
                  <div class="absolute top-0 right-0 p-4 opacity-10">
                    <mat-icon class="text-6xl">verified_user</mat-icon>
                  </div>
                  <h4 class="font-bold mb-2">Account Status</h4>
                  <p class="text-indigo-100 text-xs mb-4">Your account is verified and secured with 2FA.</p>
                  <div class="flex items-center gap-2">
                    <div class="w-2 h-2 rounded-full bg-emerald-400"></div>
                    <span class="text-[10px] font-black uppercase tracking-widest">Active Session</span>
                  </div>
                </div>
              </div>

              <!-- Settings Content -->
              <div class="lg:col-span-2 space-y-8">
                <!-- Profile Section -->
                <div class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                  <h3 class="text-lg font-bold text-slate-900 mb-8 flex items-center gap-2">
                    <mat-icon class="text-indigo-600">account_circle</mat-icon>
                    Profile Information
                  </h3>
                  
                  <div class="flex flex-col sm:flex-row items-center gap-8 mb-8">
                    <div class="relative group">
                      <img [src]="studentProfile().avatar" class="w-24 h-24 rounded-[2rem] object-cover shadow-lg border-4 border-white" alt="">
                      <button class="absolute -bottom-2 -right-2 w-8 h-8 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-lg hover:bg-indigo-700 transition-all">
                        <mat-icon class="text-sm">edit</mat-icon>
                      </button>
                    </div>
                    <div class="flex-1 space-y-1 text-center sm:text-left">
                      <h4 class="text-xl font-bold text-slate-900">{{ studentProfile().name }}</h4>
                      <p class="text-sm text-slate-500">{{ studentProfile().email }}</p>
                      <span class="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest mt-2">{{ currentRole() }}</span>
                    </div>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label for="full-name" class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Full Name</label>
                      <input id="full-name" type="text" [value]="studentProfile().name" (input)="onSettingChange()" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium text-sm">
                    </div>
                    <div>
                      <label for="email-readonly" class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Email Address (Readonly)</label>
                      <input id="email-readonly" type="email" [value]="studentProfile().email" readonly class="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 outline-none font-medium text-sm cursor-not-allowed">
                    </div>
                    <div>
                      <label for="phone-number" class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Phone Number</label>
                      <input id="phone-number" type="text" [value]="studentProfile().phone" (input)="onSettingChange()" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium text-sm">
                    </div>
                    <div>
                      <label for="section-readonly" class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Department / Section</label>
                      <input id="section-readonly" type="text" [value]="studentProfile().section" readonly class="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 outline-none font-medium text-sm cursor-not-allowed">
                    </div>
                  </div>
                </div>

                <!-- Account & Security -->
                <div class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                  <h3 class="text-lg font-bold text-slate-900 mb-8 flex items-center gap-2">
                    <mat-icon class="text-red-500">security</mat-icon>
                    Account & Security
                  </h3>
                  
                  <div class="space-y-6">
                    <div class="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div class="flex items-center gap-4">
                        <div class="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-600 shadow-sm">
                          <mat-icon>lock</mat-icon>
                        </div>
                        <div>
                          <p class="text-sm font-bold text-slate-900">Change Password</p>
                          <p class="text-[10px] text-slate-500">Last changed 3 months ago</p>
                        </div>
                      </div>
                      <button class="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all">Update</button>
                    </div>

                    <div class="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div class="flex items-center gap-4">
                        <div class="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-emerald-600 shadow-sm">
                          <mat-icon>phonelink_lock</mat-icon>
                        </div>
                        <div>
                          <p class="text-sm font-bold text-slate-900">Two-Factor Authentication</p>
                          <p class="text-[10px] text-slate-500">Add an extra layer of security</p>
                        </div>
                      </div>
                      <div class="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" class="sr-only peer" checked>
                        <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </div>
                    </div>

                    <div class="pt-4">
                      <h4 class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Active Sessions</h4>
                      <div class="space-y-3">
                        <div class="flex items-center justify-between text-xs">
                          <div class="flex items-center gap-2 text-slate-600">
                            <mat-icon class="text-sm">laptop</mat-icon>
                            <span>Chrome on Windows • Cairo, Egypt</span>
                          </div>
                          <span class="text-emerald-500 font-bold">Current</span>
                        </div>
                        <div class="flex items-center justify-between text-xs">
                          <div class="flex items-center gap-2 text-slate-600">
                            <mat-icon class="text-sm">smartphone</mat-icon>
                            <span>Safari on iPhone • Giza, Egypt</span>
                          </div>
                          <button class="text-red-500 font-bold hover:underline">Revoke</button>
                        </div>
                      </div>
                      <button class="mt-6 text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-2">
                        <mat-icon class="text-sm">logout</mat-icon>
                        Logout from all devices
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Notifications Section -->
                <div class="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                  <h3 class="text-lg font-bold text-slate-900 mb-8 flex items-center gap-2">
                    <mat-icon class="text-amber-500">notifications</mat-icon>
                    Notification Preferences
                  </h3>
                  
                  <div class="space-y-4">
                    @if (currentRole() === Role.STUDENT) {
                      <div class="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-all">
                        <div>
                          <p class="text-sm font-bold text-slate-900">Attendance Alerts</p>
                          <p class="text-[10px] text-slate-500">Notify me when my attendance drops below 75%</p>
                        </div>
                        <input type="checkbox" checked class="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500">
                      </div>
                      <div class="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-all">
                        <div>
                          <p class="text-sm font-bold text-slate-900">Grade Updates</p>
                          <p class="text-[10px] text-slate-500">Notify me when a new grade is posted</p>
                        </div>
                        <input type="checkbox" checked class="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500">
                      </div>
                    } @else if (currentRole() === Role.TEACHER) {
                      <div class="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-all">
                        <div>
                          <p class="text-sm font-bold text-slate-900">Student Risk Alerts</p>
                          <p class="text-[10px] text-slate-500">Notify me when a student reaches critical absence levels</p>
                        </div>
                        <input type="checkbox" checked class="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500">
                      </div>
                      <div class="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-all">
                        <div>
                          <p class="text-sm font-bold text-slate-900">Device Status</p>
                          <p class="text-[10px] text-slate-500">Notify me of hardware failures in my assigned rooms</p>
                        </div>
                        <input type="checkbox" checked class="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500">
                      </div>
                    } @else {
                      <div class="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-all">
                        <div>
                          <p class="text-sm font-bold text-slate-900">System Logs</p>
                          <p class="text-[10px] text-slate-500">Notify me of critical system updates and teacher activities</p>
                        </div>
                        <input type="checkbox" checked class="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500">
                      </div>
                      <div class="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-all">
                        <div>
                          <p class="text-sm font-bold text-slate-900">Hardware Alerts</p>
                          <p class="text-[10px] text-slate-500">Notify me immediately when any capture device goes offline</p>
                        </div>
                        <input type="checkbox" checked class="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500">
                      </div>
                    }
                  </div>
                </div>

                <!-- Security Section -->
                <div [class]="'p-8 rounded-[2.5rem] border shadow-sm transition-all ' + (isDarkMode() ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100')">
                  <h3 [class]="'text-lg font-bold mb-8 flex items-center gap-2 ' + (isDarkMode() ? 'text-white' : 'text-slate-900')">
                    <mat-icon [class]="theme().accentText">security</mat-icon>
                    Account & Security
                  </h3>
                  
                  <div class="space-y-6">
                    <div [class]="'flex items-center justify-between p-4 rounded-2xl border transition-all ' + (isDarkMode() ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100')">
                      <div class="flex items-center gap-4">
                        <div [class]="'w-10 h-10 rounded-xl flex items-center justify-center shadow-sm ' + (isDarkMode() ? 'bg-slate-700 text-slate-400' : 'bg-white text-slate-400')">
                          <mat-icon>lock</mat-icon>
                        </div>
                        <div>
                          <p [class]="'text-xs font-bold ' + (isDarkMode() ? 'text-white' : 'text-slate-900')">Password</p>
                          <p class="text-[10px] text-slate-500">Last changed 3 months ago</p>
                        </div>
                      </div>
                      <button (click)="updatePassword()" [class]="'px-4 py-2 border rounded-xl text-[10px] font-bold transition-all ' + (isDarkMode() ? 'bg-slate-700 border-slate-600 text-white hover:bg-slate-600' : 'bg-white border-slate-200 text-slate-900 hover:bg-slate-50')">Update Password</button>
                    </div>

                    <div [class]="'flex items-center justify-between p-4 rounded-2xl border transition-all ' + (isDarkMode() ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100')">
                      <div class="flex items-center gap-4">
                        <div [class]="'w-10 h-10 rounded-xl flex items-center justify-center shadow-sm ' + (isDarkMode() ? 'bg-slate-700 text-slate-400' : 'bg-white text-slate-400')">
                          <mat-icon>devices</mat-icon>
                        </div>
                        <div>
                          <p [class]="'text-xs font-bold ' + (isDarkMode() ? 'text-white' : 'text-slate-900')">Active Sessions</p>
                          <p class="text-[10px] text-slate-500">3 devices currently logged in</p>
                        </div>
                      </div>
                      <button (click)="logoutFromAllDevices()" [class]="'px-4 py-2 border rounded-xl text-[10px] font-bold transition-all ' + (isDarkMode() ? 'bg-slate-700 border-slate-600 text-red-400 hover:bg-red-900/20' : 'bg-white border-slate-200 text-red-600 hover:bg-red-50')">Logout All Devices</button>
                    </div>
                  </div>
                </div>

                <!-- Appearance Section -->
                <div [class]="'p-8 rounded-[2.5rem] border shadow-sm transition-all ' + (isDarkMode() ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100')">
                  <h3 [class]="'text-lg font-bold mb-8 flex items-center gap-2 ' + (isDarkMode() ? 'text-white' : 'text-slate-900')">
                    <mat-icon [class]="theme().accentText">palette</mat-icon>
                    Appearance & Language
                  </h3>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Theme Mode</p>
                      <div class="flex gap-4">
                        <button 
                          (click)="pendingDarkMode.set(false); onSettingChange()"
                          [class]="'flex-1 p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ' + (!pendingDarkMode() ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : (isDarkMode() ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-400'))"
                        >
                          <mat-icon>light_mode</mat-icon>
                          <span class="text-xs font-bold">Light</span>
                        </button>
                        <button 
                          (click)="pendingDarkMode.set(true); onSettingChange()"
                          [class]="'flex-1 p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ' + (pendingDarkMode() ? 'bg-slate-900 border-slate-800 text-white' : (isDarkMode() ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-400'))"
                        >
                          <mat-icon>dark_mode</mat-icon>
                          <span class="text-xs font-bold">Dark</span>
                        </button>
                      </div>
                    </div>

                    <div>
                      <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">System Language</p>
                      <select 
                        [value]="pendingLanguage()"
                        (change)="pendingLanguage.set($any($event.target).value); onSettingChange()"
                        [class]="'w-full px-4 py-3 border rounded-xl outline-none transition-all font-bold text-sm ' + (isDarkMode() ? 'bg-slate-800 border-slate-700 text-white focus:border-indigo-500' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-indigo-500')"
                      >
                        <option value="English">English (US)</option>
                        <option value="Arabic">العربية (Arabic)</option>
                        <option value="German">Deutsch (German)</option>
                      </select>
                    </div>

                    <div class="md:col-span-2">
                      <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Font Size</p>
                      <div class="flex items-center gap-8 px-4">
                        <span class="text-xs font-bold text-slate-400">A</span>
                        <input 
                          type="range" 
                          min="1" max="3" step="1"
                          [value]="pendingFontSize() === 'Small' ? 1 : pendingFontSize() === 'Medium' ? 2 : 3"
                          (input)="onFontSizeChange($any($event.target).value)"
                          [class]="'flex-1 h-2 rounded-lg appearance-none cursor-pointer accent-indigo-600 ' + (isDarkMode() ? 'bg-slate-800' : 'bg-slate-100')"
                        >
                        <span [class]="'text-xl font-bold ' + (isDarkMode() ? 'text-white' : 'text-slate-900')">A</span>
                      </div>
                      <div class="flex justify-between px-4 mt-2">
                        <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Small</span>
                        <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Medium</span>
                        <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Large</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        } @else if (currentView() === 'support') {
          <!-- Support Center View -->
          <div class="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div class="flex items-center justify-between mb-8">
              <div>
                <h2 class="text-3xl font-display font-bold text-slate-900 tracking-tight">Support Center</h2>
                <p class="text-slate-500 mt-1">Find help, tutorials, and contact our support team.</p>
              </div>
              <button (click)="startTutorial()" class="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center gap-2">
                <mat-icon>target</mat-icon>
                Show me how to...
              </button>
            </div>

            <!-- Smart Help Dashboard -->
            <div class="mb-12">
              <div class="relative max-w-2xl mx-auto mb-12">
                <mat-icon class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</mat-icon>
                <input 
                  type="text" 
                  [value]="supportSearchQuery()"
                  (input)="supportSearchQuery.set($any($event.target).value)"
                  placeholder="Search for help..." 
                  class="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:border-indigo-500 outline-none transition-all font-medium"
                >
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                @for (cat of supportCategories; track cat.id) {
                  <button 
                    (click)="selectedSupportCategory.set(cat.id)"
                    [class]="'p-6 rounded-3xl border transition-all text-left group ' + (selectedSupportCategory() === cat.id ? 'bg-white border-indigo-500 shadow-xl ring-2 ring-indigo-500/10' : 'bg-white border-slate-100 shadow-sm hover:border-indigo-200 hover:shadow-md')"
                  >
                    <div [class]="'w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ' + cat.color">
                      <mat-icon>{{ cat.icon }}</mat-icon>
                    </div>
                    <h4 class="font-bold text-slate-900 mb-1">{{ cat.name }}</h4>
                    <p class="text-[10px] text-slate-500 leading-relaxed">{{ cat.desc }}</p>
                  </button>
                }
              </div>
            </div>

            <!-- 3-Column Layout -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <!-- Left: FAQ -->
              <div class="lg:col-span-3 space-y-6">
                <h3 class="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <mat-icon class="text-indigo-600">quiz</mat-icon>
                  Quick FAQ
                </h3>
                <div class="space-y-4">
                  @for (faq of faqs; track faq.q) {
                    <div class="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                      <p class="text-xs font-bold text-slate-900 mb-2">{{ faq.q }}</p>
                      <p class="text-[10px] text-slate-500 leading-relaxed">{{ faq.a }}</p>
                    </div>
                  }
                </div>
              </div>

              <!-- Center: Articles -->
              <div class="lg:col-span-6 space-y-6">
                <h3 class="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <mat-icon class="text-emerald-600">article</mat-icon>
                  Help Articles
                </h3>
                <div class="space-y-4">
                  <div class="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:border-indigo-200 transition-all cursor-pointer group">
                    <div class="flex items-center justify-between mb-4">
                      <span class="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest">Guide</span>
                      <span class="text-[10px] text-slate-400">5 min read</span>
                    </div>
                    <h4 class="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">Getting Started with Attendify Dashboard</h4>
                    <p class="text-sm text-slate-500 mt-2 leading-relaxed">Learn the basics of navigating your new dashboard, managing students, and setting up devices.</p>
                  </div>
                  <div class="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:border-indigo-200 transition-all cursor-pointer group">
                    <div class="flex items-center justify-between mb-4">
                      <span class="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest">Technical</span>
                      <span class="text-[10px] text-slate-400">8 min read</span>
                    </div>
                    <h4 class="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">Troubleshooting Capture Device Connectivity</h4>
                    <p class="text-sm text-slate-500 mt-2 leading-relaxed">A deep dive into common network issues and how to ensure your devices stay online 24/7.</p>
                  </div>
                </div>
              </div>

              <!-- Right: Quick Chat Box -->
              <div class="lg:col-span-3">
                <div class="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden flex flex-col h-[500px]">
                  <div class="p-4 bg-indigo-600 text-white flex items-center gap-3">
                    <div class="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                      <mat-icon class="text-sm">chat</mat-icon>
                    </div>
                    <div>
                      <p class="text-xs font-bold">Quick Support Chat</p>
                      <p class="text-[8px] text-indigo-100">Online • Usually replies in 5m</p>
                    </div>
                  </div>
                  <div class="flex-1 p-4 overflow-y-auto space-y-4 custom-scrollbar bg-slate-50">
                    @for (msg of supportMessages(); track $index) {
                      <div [class]="'flex ' + (msg.isBot ? 'justify-start' : 'justify-end')">
                        <div [class]="'max-w-[85%] p-3 rounded-2xl text-xs shadow-sm ' + (msg.isBot ? 'bg-white text-slate-700 rounded-tl-none' : 'bg-indigo-600 text-white rounded-tr-none')">
                          {{ msg.text }}
                          <p [class]="'text-[8px] mt-1 font-bold uppercase ' + (msg.isBot ? 'text-slate-400' : 'text-indigo-200')">{{ msg.time }}</p>
                        </div>
                      </div>
                    }
                    @if (isTyping()) {
                      <div class="flex justify-start">
                        <div class="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                          <div class="w-1 h-1 bg-slate-300 rounded-full animate-bounce"></div>
                          <div class="w-1 h-1 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                          <div class="w-1 h-1 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                        </div>
                      </div>
                    }
                  </div>
                  <div class="p-3 border-t border-slate-100 bg-white">
                    <div class="flex gap-2">
                      <input 
                        type="text" 
                        [ngModel]="newSupportMessage()"
                        (ngModelChange)="newSupportMessage.set($event)"
                        (keyup.enter)="sendSupportMessage()"
                        placeholder="Type a message..." 
                        class="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-indigo-500 transition-all"
                      >
                      <button (click)="sendSupportMessage()" class="w-8 h-8 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-lg hover:bg-indigo-700 transition-all">
                        <mat-icon class="text-sm">send</mat-icon>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        } @else if (currentView() === 'privacy') {
          <!-- Privacy Policy View -->
          <div class="animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-4xl mx-auto">
            <div class="text-center mb-12">
              <div class="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <mat-icon class="text-3xl">shield</mat-icon>
              </div>
              <h2 class="text-4xl font-display font-bold text-slate-900 tracking-tight">Privacy Policy</h2>
              <p class="text-slate-500 mt-2">How we protect and manage your data at AITU Attendify.</p>
            </div>

            <!-- Role-Based Highlight -->
            <div class="mb-8 p-6 rounded-3xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 flex items-center gap-4">
              <div class="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-indigo-600 shadow-sm">
                <mat-icon>account_circle</mat-icon>
              </div>
              <div>
                <p class="text-xs font-black text-indigo-600 uppercase tracking-widest">Your Role: {{ currentRole() }}</p>
                <p class="text-sm text-slate-700 font-medium mt-1">
                  @if (currentRole() === Role.STUDENT) {
                    You can only view your own data. Your privacy is our priority.
                  } @else if (currentRole() === Role.ADMIN) {
                    You are responsible for protecting system data and managing access controls.
                  } @else {
                    You can view data for students in your assigned sections only.
                  }
                </p>
              </div>
            </div>

            <!-- Accordion Sections -->
            <div class="space-y-4">
              @for (section of privacySections; track section.id) {
                <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden transition-all" [class.shadow-md]="expandedPrivacySections().has(section.id)">
                  <button 
                    (click)="togglePrivacySection(section.id)"
                    class="w-full p-6 flex items-center justify-between hover:bg-slate-50 transition-all"
                  >
                    <div class="flex items-center gap-4">
                      <div class="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                        <mat-icon>{{ section.icon }}</mat-icon>
                      </div>
                      <h4 class="font-bold text-slate-900">{{ section.title }}</h4>
                    </div>
                    <mat-icon [class]="'text-slate-400 transition-transform duration-300 ' + (expandedPrivacySections().has(section.id) ? 'rotate-180' : '')">expand_more</mat-icon>
                  </button>
                  @if (expandedPrivacySections().has(section.id)) {
                    <div class="px-20 pb-8 animate-in slide-in-from-top-2 duration-300">
                      <p class="text-slate-600 leading-relaxed">{{ section.content }}</p>
                    </div>
                  }
                </div>
              }
            </div>

            <div class="mt-12 p-8 bg-slate-900 rounded-[2.5rem] text-white text-center">
              <h4 class="text-xl font-bold mb-4">Questions about your data?</h4>
              <p class="text-slate-400 text-sm mb-8">Our Data Protection Officer is here to help you understand your rights.</p>
              <button (click)="openSupport('security')" class="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20">Contact DPO</button>
            </div>
          </div>
        }

          <!-- Professional Footer -->
          <footer class="mt-16 bg-slate-900 text-slate-400 rounded-t-[3rem] overflow-hidden border-t border-slate-800">
            <div class="max-w-7xl mx-auto px-8 pt-16 pb-8">
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                <!-- University Info -->
                <div class="lg:col-span-2">
                  <div class="flex items-center gap-4 mb-6">
                    <div class="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-1 shadow-xl">
                      <img src="https://upload.wikimedia.org/wikipedia/en/thumb/b/ba/Flag_of_Germany.svg/1200px-Flag_of_Germany.svg.png" class="w-full h-full object-contain rounded" alt="German Logo">
                    </div>
                    <div>
                      <h3 class="text-white font-display font-bold text-xl tracking-tight">Assiut International Technological University (AITU)</h3>
                      <p class="text-indigo-400 text-sm font-bold mt-1">الكلية التكنولوجية المصرية الالمانية بأسيوط</p>
                    </div>
                  </div>
                  <p class="text-slate-500 text-sm leading-relaxed max-w-md mb-8">
                    Empowering the next generation of technical leaders through international standards and German-Egyptian collaboration. 
                    <span class="block mt-2 font-bold text-slate-400 italic">"Smart attendance, smarter university"</span>
                  </p>
                  <div class="flex gap-4">
                    <button (click)="isFeedbackModalOpen.set(true)" class="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-600/20">Feedback</button>
                    <button (click)="isSupportChatOpen.set(!isSupportChatOpen())" class="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold text-sm transition-all border border-white/10">Support Chat</button>
                  </div>
                </div>

                <!-- Contact Info -->
                <div>
                  <h4 class="text-white font-bold mb-6 uppercase tracking-widest text-xs">Contact Us</h4>
                  <ul class="space-y-4">
                    <li class="flex items-center gap-3 group cursor-pointer">
                      <div class="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-indigo-600 transition-all">
                        <mat-icon class="text-sm">location_on</mat-icon>
                      </div>
                      <span class="text-sm group-hover:text-white transition-colors">Asyut, Egypt</span>
                    </li>
                    <li class="flex items-center gap-3 group cursor-pointer">
                      <div class="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-emerald-600 transition-all">
                        <mat-icon class="text-sm">phone</mat-icon>
                      </div>
                      <span class="text-sm group-hover:text-white transition-colors">+20 88 2350809</span>
                    </li>
                    <li class="flex items-center gap-3 group cursor-pointer">
                      <div class="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-sky-600 transition-all">
                        <mat-icon class="text-sm">mail</mat-icon>
                      </div>
                      <span class="text-sm group-hover:text-white transition-colors">egcasyut@outlook.com</span>
                    </li>
                  </ul>
                </div>

                <!-- Social & Security -->
                <div>
                  <h4 class="text-white font-bold mb-6 uppercase tracking-widest text-xs">Connect & Security</h4>
                  <div class="flex gap-3 mb-8">
                    <a href="https://www.facebook.com/share/1DHDC1DuHG/" target="_blank" class="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-indigo-600 hover:scale-110 transition-all text-white">
                      <mat-icon>facebook</mat-icon>
                    </a>
                    <a href="https://wa.me/20882350809" target="_blank" class="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-emerald-600 hover:scale-110 transition-all text-white">
                      <mat-icon>chat</mat-icon>
                    </a>
                    <a href="mailto:egcasyut@outlook.com" class="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-sky-600 hover:scale-110 transition-all text-white">
                      <mat-icon>alternate_email</mat-icon>
                    </a>
                  </div>
                  <div class="space-y-3">
                    <div class="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                      <mat-icon class="text-xs text-emerald-500">verified_user</mat-icon>
                      Secure Session Based Auth
                    </div>
                    <div class="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                      <mat-icon class="text-xs text-emerald-500">shield</mat-icon>
                      Role-Based Access Control
                    </div>
                    <div class="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                      <mat-icon class="text-xs text-emerald-500">lock</mat-icon>
                      Encrypted Data Transmission
                    </div>
                  </div>
                </div>
              </div>

              <div class="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
                <p class="text-xs text-slate-600 font-medium">© 2025 Assiut International Technological University. All rights reserved.</p>
                <div class="flex items-center gap-6">
                  <a href="https://www.facebook.com/share/1DHDC1DuHG/" target="_blank" class="text-xs text-slate-600 hover:text-white transition-colors font-bold uppercase tracking-widest">University Website</a>
                  <button (click)="currentView.set('privacy')" class="text-xs text-slate-600 hover:text-white transition-colors font-bold uppercase tracking-widest">Privacy Policy</button>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </main>

      <!-- Teachers List Modal (Admin Only) -->
      @if (isTeachersListOpen()) {
        <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div 
            (click)="isTeachersListOpen.set(false)" 
            (keydown.escape)="isTeachersListOpen.set(false)"
            role="button"
            tabindex="0"
            class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
          ></div>
          <div class="bg-white w-full max-w-4xl rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in duration-300">
            <div class="p-8">
              <div class="flex items-center justify-between mb-8">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/20">
                    <mat-icon>school</mat-icon>
                  </div>
                  <h3 class="text-2xl font-display font-bold text-slate-900">Teachers List</h3>
                </div>
                <button (click)="isTeachersListOpen.set(false)" class="p-2 hover:bg-slate-100 rounded-xl text-slate-400">
                  <mat-icon>close</mat-icon>
                </button>
              </div>

              <div class="mb-6 relative">
                <mat-icon class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</mat-icon>
                <input 
                  type="text" 
                  [value]="teachersSearchQuery()"
                  (input)="teachersSearchQuery.set($any($event.target).value)"
                  placeholder="Search by name, department or subject..." 
                  class="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:border-indigo-500 transition-all"
                >
              </div>

              <div class="overflow-x-auto max-h-[500px] custom-scrollbar">
                <table class="w-full text-left border-collapse">
                  <thead>
                    <tr class="bg-slate-50">
                      <th class="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Teacher</th>
                      <th class="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Department</th>
                      <th class="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Subject</th>
                      <th class="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Email</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-50">
                    @for (teacher of filteredTeachers(); track teacher.email) {
                      <tr class="hover:bg-slate-50/50 transition-colors">
                        <td class="px-6 py-4">
                          <div class="flex items-center gap-3">
                            <div class="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">
                              {{ teacher.name.charAt(0) }}
                            </div>
                            <span class="text-sm font-bold text-slate-900">{{ teacher.name }}</span>
                          </div>
                        </td>
                        <td class="px-6 py-4 text-xs font-medium text-slate-600">{{ teacher.department }}</td>
                        <td class="px-6 py-4">
                          <span class="px-2 py-1 bg-indigo-50 text-indigo-600 rounded-md text-[10px] font-bold">{{ teacher.subject }}</span>
                        </td>
                        <td class="px-6 py-4 text-xs text-slate-500">{{ teacher.email }}</td>
                      </tr>
                    } @empty {
                      <tr>
                        <td colspan="4" class="px-6 py-12 text-center text-slate-400">
                          <mat-icon class="text-4xl mb-2">search_off</mat-icon>
                          <p class="text-sm font-medium">No teachers found.</p>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      }

      <!-- Manual Attendance Modal (Teacher Only) -->
      @if (isManualAttendanceModalOpen()) {
        <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div 
            (click)="isManualAttendanceModalOpen.set(false)" 
            (keydown.escape)="isManualAttendanceModalOpen.set(false)"
            role="button"
            tabindex="0"
            class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
          ></div>
          <div class="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in duration-300">
            <div class="p-8">
              <div class="flex items-center justify-between mb-8">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-600/20">
                    <mat-icon>how_to_reg</mat-icon>
                  </div>
                  <h3 class="text-2xl font-display font-bold text-slate-900">Manual Attendance</h3>
                </div>
                <button (click)="isManualAttendanceModalOpen.set(false)" class="p-2 hover:bg-slate-100 rounded-xl text-slate-400">
                  <mat-icon>close</mat-icon>
                </button>
              </div>

              <div class="space-y-6">
                <div>
                  <label for="manual-student" class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Select Student</label>
                  <select 
                    id="manual-student"
                    [(ngModel)]="manualAttendance.studentId"
                    class="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-emerald-500 transition-all"
                  >
                    <option value="">Choose a student...</option>
                    @for (student of students(); track student.id) {
                      <option [value]="student.id">{{ student.name }} ({{ student.id }})</option>
                    }
                  </select>
                </div>

                <div>
                  <label for="manual-status" class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Attendance Status</label>
                  <div class="grid grid-cols-2 gap-3">
                    <button 
                      (click)="manualAttendance.status = 'Present'"
                      [class]="'py-3 rounded-xl font-bold text-sm transition-all border ' + (manualAttendance.status === 'Present' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-200')"
                    >Present</button>
                    <button 
                      (click)="manualAttendance.status = 'Absent'"
                      [class]="'py-3 rounded-xl font-bold text-sm transition-all border ' + (manualAttendance.status === 'Absent' ? 'bg-red-600 text-white border-red-600' : 'bg-white text-slate-600 border-slate-200')"
                    >Absent</button>
                  </div>
                </div>

                <div>
                  <label for="manual-date" class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Date</label>
                  <input 
                    id="manual-date"
                    type="date" 
                    [(ngModel)]="manualAttendance.date"
                    class="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-emerald-500 transition-all"
                  >
                </div>

                <button 
                  (click)="submitManualAttendance()"
                  [disabled]="!manualAttendance.studentId"
                  class="w-full py-4 bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Attendance
                </button>
              </div>
            </div>
          </div>
        </div>
      }

      <!-- Role Permission Editor Modal -->
      @if (isPermissionModalOpen()) {
        <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div 
            (click)="isPermissionModalOpen.set(false)" 
            (keydown.escape)="isPermissionModalOpen.set(false)"
            role="button"
            tabindex="0"
            class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
          ></div>
          <div class="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in duration-300">
            <div class="p-8">
              <div class="flex items-center justify-between mb-8">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/20">
                    <mat-icon>security</mat-icon>
                  </div>
                  <h3 class="text-2xl font-display font-bold text-slate-900">Role Permissions</h3>
                </div>
                <button (click)="isPermissionModalOpen.set(false)" class="p-2 hover:bg-slate-100 rounded-xl text-slate-400">
                  <mat-icon>close</mat-icon>
                </button>
              </div>

              <p class="text-sm text-slate-500 mb-8 leading-relaxed">Configure what the <span class="font-bold text-emerald-600">Teacher</span> role is allowed to perform within the system.</p>
              
              <div class="space-y-4">
                <div class="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-all hover:border-indigo-200">
                  <div class="flex items-center gap-3">
                    <mat-icon class="text-slate-400">edit</mat-icon>
                    <span class="text-sm font-bold text-slate-700">Can edit attendance</span>
                  </div>
                  <button 
                    (click)="togglePermission('canEditAttendance')"
                    [class]="'w-12 h-6 rounded-full transition-all relative ' + (permissions().canEditAttendance ? 'bg-indigo-600' : 'bg-slate-300')"
                  >
                    <div [class]="'absolute top-1 w-4 h-4 bg-white rounded-full transition-all ' + (permissions().canEditAttendance ? 'right-1' : 'left-1')"></div>
                  </button>
                </div>

                <div class="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-all hover:border-indigo-200">
                  <div class="flex items-center gap-3">
                    <mat-icon class="text-slate-400">download</mat-icon>
                    <span class="text-sm font-bold text-slate-700">Can export data</span>
                  </div>
                  <button 
                    (click)="togglePermission('canExportData')"
                    [class]="'w-12 h-6 rounded-full transition-all relative ' + (permissions().canExportData ? 'bg-indigo-600' : 'bg-slate-300')"
                  >
                    <div [class]="'absolute top-1 w-4 h-4 bg-white rounded-full transition-all ' + (permissions().canExportData ? 'right-1' : 'left-1')"></div>
                  </button>
                </div>

                <div class="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-all hover:border-indigo-200">
                  <div class="flex items-center gap-3">
                    <mat-icon class="text-slate-400">add_circle</mat-icon>
                    <span class="text-sm font-bold text-slate-700">Can add manual entries</span>
                  </div>
                  <button 
                    (click)="togglePermission('canAddManualEntries')"
                    [class]="'w-12 h-6 rounded-full transition-all relative ' + (permissions().canAddManualEntries ? 'bg-indigo-600' : 'bg-slate-300')"
                  >
                    <div [class]="'absolute top-1 w-4 h-4 bg-white rounded-full transition-all ' + (permissions().canAddManualEntries ? 'right-1' : 'left-1')"></div>
                  </button>
                </div>

                <div class="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-all hover:border-indigo-200">
                  <div class="flex items-center gap-3">
                    <mat-icon class="text-slate-400">analytics</mat-icon>
                    <span class="text-sm font-bold text-slate-700">Can view analytics</span>
                  </div>
                  <button 
                    (click)="togglePermission('canViewAnalytics')"
                    [class]="'w-12 h-6 rounded-full transition-all relative ' + (permissions().canViewAnalytics ? 'bg-indigo-600' : 'bg-slate-300')"
                  >
                    <div [class]="'absolute top-1 w-4 h-4 bg-white rounded-full transition-all ' + (permissions().canViewAnalytics ? 'right-1' : 'left-1')"></div>
                  </button>
                </div>
              </div>

              <div class="mt-10">
                <button (click)="isPermissionModalOpen.set(false)" class="w-full py-3.5 bg-slate-900 text-white font-bold rounded-xl shadow-lg hover:bg-slate-800 transition-all">Save Permissions</button>
              </div>
            </div>
          </div>
        </div>
      }
      @if (isAddTeacherModalOpen()) {
        <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div 
            (click)="isAddTeacherModalOpen.set(false)" 
            (keydown.escape)="isAddTeacherModalOpen.set(false)"
            role="button"
            tabindex="0"
            class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
          ></div>
          <div class="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in duration-300">
            <div class="p-8">
              <div class="flex items-center justify-between mb-8">
                <h3 class="text-2xl font-display font-bold text-slate-900">Add New Teacher</h3>
                <button (click)="isAddTeacherModalOpen.set(false)" class="p-2 hover:bg-slate-100 rounded-xl text-slate-400">
                  <mat-icon>close</mat-icon>
                </button>
              </div>
              
              <div class="space-y-6">
                <div>
                  <label for="teacher-name" class="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Full Name</label>
                  <input id="teacher-name" type="text" [(ngModel)]="newTeacher.name" placeholder="Dr. John Doe" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium">
                </div>
                <div>
                  <label for="teacher-email" class="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Email Address</label>
                  <input id="teacher-email" type="email" [(ngModel)]="newTeacher.email" placeholder="john.doe@aitu.edu" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium">
                </div>
                <div>
                  <label for="teacher-dept" class="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Department</label>
                  <select id="teacher-dept" [(ngModel)]="newTeacher.department" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium">
                    <option value="Computer Science">Computer Science</option>
                    <option value="Information Tech">Information Tech</option>
                    <option value="Engineering">Engineering</option>
                  </select>
                </div>
                <div>
                  <label for="teacher-subject" class="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Main Subject</label>
                  <input id="teacher-subject" type="text" [(ngModel)]="newTeacher.subject" placeholder="e.g. Algorithms" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium">
                </div>
              </div>

              <div class="flex gap-3 mt-10">
                <button (click)="isAddTeacherModalOpen.set(false)" class="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl transition-all">Cancel</button>
                <button (click)="addTeacher()" [class]="'flex-1 py-3.5 text-white font-bold rounded-xl shadow-lg transition-all ' + theme().button">Add Teacher</button>
              </div>
            </div>
          </div>
        </div>
      }

      <!-- Attendance History Modal (Student Profile) -->
      @if (isHistoryModalOpen(); as student) {
        @if (selectedStudentForHistory(); as student) {
          <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div 
              (click)="isHistoryModalOpen.set(false)" 
              (keydown.escape)="isHistoryModalOpen.set(false)"
              role="button"
              tabindex="0"
              class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
            ></div>
            <div class="bg-white w-full max-w-4xl rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in duration-300 flex flex-col md:flex-row h-[90vh] md:h-auto">
              <!-- Sidebar of Modal -->
              <div class="w-full md:w-80 bg-slate-50 border-r border-slate-100 p-8 flex flex-col items-center text-center">
                <div class="relative mb-6">
                  <div class="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden ring-4 ring-indigo-50">
                    <img [src]="student.avatar" class="w-full h-full object-cover" alt="">
                  </div>
                  <div class="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-indigo-600">
                    <mat-icon class="text-lg">verified</mat-icon>
                  </div>
                </div>
                
                <h3 class="text-2xl font-display font-bold text-slate-900">{{ student.name }}</h3>
                <p class="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">{{ student.id }}</p>
                <span class="mt-4 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-[10px] font-black uppercase tracking-widest">
                  {{ student.section }}
                </span>

                <div class="mt-8 w-full space-y-3 text-left">
                  <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Status Badges</p>
                  <div class="flex flex-wrap gap-2">
                    @if (student.attendance >= 95) {
                      <span class="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-[9px] font-bold flex items-center gap-1">
                        <mat-icon class="text-[10px] h-auto w-auto">workspace_premium</mat-icon>
                        Perfect Attendance
                      </span>
                    }
                    @if (student.attendance < 75) {
                      <span class="px-2 py-1 bg-red-100 text-red-700 rounded-lg text-[9px] font-bold flex items-center gap-1">
                        <mat-icon class="text-[10px] h-auto w-auto">error_outline</mat-icon>
                        At Risk
                      </span>
                    }
                    @if (student.consecutiveAbsences >= 2) {
                      <span class="px-2 py-1 bg-amber-100 text-amber-700 rounded-lg text-[9px] font-bold flex items-center gap-1">
                        <mat-icon class="text-[10px] h-auto w-auto">history</mat-icon>
                        Frequent Absence
                      </span>
                    }
                    @if (student.consecutiveAbsences >= 3) {
                      <span class="px-2 py-1 bg-red-600 text-white rounded-lg text-[9px] font-bold flex items-center gap-1 animate-pulse">
                        <mat-icon class="text-[10px] h-auto w-auto">warning</mat-icon>
                        Needs Attention
                      </span>
                    }
                  </div>
                </div>

                <div class="mt-auto pt-8 w-full">
                  <button (click)="isHistoryModalOpen.set(false)" class="w-full py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all shadow-lg text-sm">Close Profile</button>
                </div>
              </div>

              <!-- Main Content of Modal -->
              <div class="flex-1 p-8 overflow-y-auto custom-scrollbar">
                <div class="flex items-center justify-between mb-8">
                  <h4 class="text-xl font-bold text-slate-900">Attendance Analytics</h4>
                  <div class="flex gap-2">
                    <button class="p-2 hover:bg-slate-100 rounded-xl text-slate-400">
                      <mat-icon>share</mat-icon>
                    </button>
                    <button class="p-2 hover:bg-slate-100 rounded-xl text-slate-400">
                      <mat-icon>print</mat-icon>
                    </button>
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <!-- Progress Circle -->
                  <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center justify-center">
                    <div class="relative w-32 h-32">
                      <svg class="w-full h-full" viewBox="0 0 100 100">
                        <circle class="text-slate-100 stroke-current" stroke-width="8" fill="transparent" r="40" cx="50" cy="50" />
                        <circle 
                          class="text-indigo-600 stroke-current transition-all duration-1000" 
                          stroke-width="8" 
                          stroke-linecap="round" 
                          fill="transparent" 
                          r="40" 
                          cx="50" 
                          cy="50" 
                          [attr.stroke-dasharray]="251.2"
                          [attr.stroke-dashoffset]="251.2 - (251.2 * student.attendance / 100)"
                          transform="rotate(-90 50 50)"
                        />
                      </svg>
                      <div class="absolute inset-0 flex flex-col items-center justify-center">
                        <span class="text-2xl font-bold text-slate-900">{{ student.attendance }}%</span>
                        <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Overall</span>
                      </div>
                    </div>
                    <p class="mt-4 text-xs font-bold text-slate-500">Attendance Progress Circle</p>
                  </div>

                  <!-- Weekly Graph -->
                  <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Weekly Attendance Graph</p>
                    <div class="h-32 flex items-end gap-2">
                      @for (val of student.weeklyData; track $index) {
                        <div class="flex-1 flex flex-col items-center gap-1 group">
                          <div 
                            class="w-full bg-indigo-100 rounded-t-md transition-all duration-500 group-hover:bg-indigo-500 relative" 
                            [style.height.%]="val"
                          >
                            <div class="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[8px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                              {{ val }}%
                            </div>
                          </div>
                          <span class="text-[8px] font-bold text-slate-400">W{{ $index + 1 }}</span>
                        </div>
                      }
                    </div>
                  </div>
                </div>

                <!-- Timeline -->
                <div>
                  <h5 class="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-6">Attendance Timeline</h5>
                  <div class="space-y-4">
                    @for (log of student.logs; track log.date) {
                      <div class="flex gap-4 relative">
                        @if (!$last) {
                          <div class="absolute left-5 top-10 bottom-[-16px] w-px bg-slate-100"></div>
                        }
                        <div [class]="'w-10 h-10 rounded-xl flex items-center justify-center shrink-0 z-10 ' + (log.status === 'Present' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')">
                          <mat-icon class="text-sm">{{ log.status === 'Present' ? 'check_circle' : 'cancel' }}</mat-icon>
                        </div>
                        <div class="flex-1 pb-4">
                          <div class="flex items-center justify-between">
                            <p class="text-sm font-bold text-slate-900">{{ log.date }}</p>
                            <span [class]="'text-[9px] font-black uppercase tracking-widest ' + (log.status === 'Present' ? 'text-emerald-500' : 'text-red-500')">
                              {{ log.status }}
                            </span>
                          </div>
                          <p class="text-xs text-slate-500 mt-0.5">{{ log.room }} • {{ log.time }}</p>
                        </div>
                      </div>
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>
        }
      }

      <!-- Add Student Modal -->
      @if (isAddModalOpen()) {
        <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div 
            (click)="isAddModalOpen.set(false)" 
            (keydown.escape)="isAddModalOpen.set(false)"
            role="button"
            tabindex="0"
            class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
          ></div>
          <div class="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in duration-300">
            <div class="p-8">
              <div class="flex items-center justify-between mb-8">
                <h3 class="text-2xl font-display font-bold text-slate-900">Add New Student</h3>
                <button (click)="isAddModalOpen.set(false)" class="p-2 hover:bg-slate-100 rounded-xl text-slate-400">
                  <mat-icon>close</mat-icon>
                </button>
              </div>
              
              <div class="space-y-6">
                <div>
                  <label for="add-name" class="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Full Name</label>
                  <input id="add-name" type="text" [(ngModel)]="newStudent.name" placeholder="Enter student name" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium">
                </div>
                <div>
                  <label for="add-id" class="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Student ID</label>
                  <input id="add-id" type="text" [(ngModel)]="newStudent.id" readonly class="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 outline-none font-mono">
                </div>
                <div>
                  <label for="add-section" class="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Assign Section / Lecture</label>
                  <select id="add-section" [(ngModel)]="newStudent.section" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium">
                    <option value="" disabled>Select a section</option>
                    <option value="CS-A1">CS-A1 (Computer Science)</option>
                    <option value="CS-B2">CS-B2 (Computer Science)</option>
                    <option value="IT-301">IT-301 (Information Tech)</option>
                    <option value="ENG-101">ENG-101 (Engineering)</option>
                  </select>
                </div>
              </div>

              <div class="flex gap-3 mt-10">
                <button (click)="closeAddModal()" class="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl transition-all">Cancel</button>
                <button (click)="addStudent()" [class]="'flex-1 py-3.5 text-white font-bold rounded-xl shadow-lg transition-all ' + theme().button">Create Student</button>
              </div>
            </div>
          </div>
        </div>
      }

      <!-- Edit Student Modal -->
      @if (editingStudent(); as student) {
        <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div 
            (click)="closeEditModal()" 
            (keydown.escape)="closeEditModal()"
            role="button"
            tabindex="0"
            class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
          ></div>
            <div class="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in duration-300">
              <div class="p-8">
                <div class="flex items-center justify-between mb-8">
                  <h3 class="text-2xl font-display font-bold text-slate-900">Edit Student</h3>
                  <button (click)="closeEditModal()" class="p-2 hover:bg-slate-100 rounded-xl text-slate-400">
                    <mat-icon>close</mat-icon>
                  </button>
                </div>
                
                <div class="space-y-6">
                  <div>
                    <label for="edit-name" class="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Full Name</label>
                    <input id="edit-name" type="text" [(ngModel)]="student.name" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium">
                  </div>
                  <div>
                    <label for="edit-section" class="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Section / Lecture</label>
                    <select id="edit-section" [(ngModel)]="student.section" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium">
                      <option value="CS-A1">CS-A1 (Computer Science)</option>
                      <option value="CS-B2">CS-B2 (Computer Science)</option>
                      <option value="IT-301">IT-301 (Information Tech)</option>
                      <option value="ENG-101">ENG-101 (Engineering)</option>
                    </select>
                  </div>
                  <div>
                    <label for="edit-attendance" class="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Attendance (%)</label>
                    <div class="flex items-center gap-4">
                      <input id="edit-attendance" type="range" [(ngModel)]="student.attendance" min="0" max="100" class="flex-1 h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600">
                      <span class="text-sm font-bold text-slate-900 w-10">{{ student.attendance }}%</span>
                    </div>
                  </div>
                </div>

                <div class="flex gap-3 mt-10">
                  <button (click)="closeEditModal()" class="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl transition-all">Cancel</button>
                  <button (click)="updateStudent()" [class]="'flex-1 py-3.5 text-white font-bold rounded-xl shadow-lg transition-all ' + theme().button">Save Changes</button>
                </div>
              </div>
            </div>
          </div>
        }

        <!-- Support Chat Widget -->
        @if (isSupportChatOpen()) {
          <div class="fixed bottom-6 right-6 w-80 sm:w-96 bg-white rounded-[2rem] shadow-2xl border border-slate-100 z-[100] overflow-hidden animate-in slide-in-from-bottom-10 duration-500">
            <!-- Chat Header -->
            <div class="p-5 bg-indigo-600 text-white flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center relative">
                  <mat-icon>support_agent</mat-icon>
                  <div class="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-indigo-600 rounded-full"></div>
                </div>
                <div>
                  <h4 class="text-sm font-bold">Support Center</h4>
                  <p class="text-[10px] text-indigo-100">Online • Typically replies in minutes</p>
                </div>
              </div>
              <button (click)="isSupportChatOpen.set(false)" class="p-2 hover:bg-white/10 rounded-xl transition-all">
                <mat-icon>close</mat-icon>
              </button>
            </div>

            <!-- Chat Messages -->
            <div class="h-80 overflow-y-auto p-5 space-y-4 bg-slate-50/50 custom-scrollbar">
              @for (msg of supportMessages(); track $index) {
                <div [class]="'flex ' + (msg.isBot ? 'justify-start' : 'justify-end')">
                  <div [class]="'max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ' + 
                    (msg.isBot ? 'bg-white text-slate-700 shadow-sm rounded-tl-none' : 'bg-indigo-600 text-white rounded-tr-none shadow-lg shadow-indigo-600/20')">
                    {{ msg.text }}
                    <p [class]="'text-[8px] mt-1 font-bold uppercase ' + (msg.isBot ? 'text-slate-400' : 'text-indigo-200')">{{ msg.time }}</p>
                  </div>
                </div>
              }
              @if (isTyping()) {
                <div class="flex justify-start">
                  <div class="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                    <div class="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></div>
                    <div class="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div class="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              }
            </div>

            <!-- Chat Input -->
            <div class="p-4 bg-white border-t border-slate-100 flex gap-2">
              <input 
                type="text" 
                [value]="newSupportMessage()"
                (input)="newSupportMessage.set($any($event.target).value)"
                (keydown.enter)="sendSupportMessage()"
                placeholder="Type your message..." 
                class="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs outline-none focus:border-indigo-500 transition-all"
              >
              <button (click)="sendSupportMessage()" class="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all">
                <mat-icon class="text-sm">send</mat-icon>
              </button>
            </div>
          </div>
        }

        <!-- Feedback Modal -->
        @if (isFeedbackModalOpen()) {
          <div class="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6">
            <div 
              (click)="isFeedbackModalOpen.set(false)" 
              (keydown.escape)="isFeedbackModalOpen.set(false)"
              role="button"
              tabindex="0"
              class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
            ></div>
            <div class="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in duration-300">
              <div class="p-8">
                <div class="flex items-center justify-between mb-8">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/20">
                      <mat-icon>favorite</mat-icon>
                    </div>
                    <h3 class="text-2xl font-display font-bold text-slate-900">We value your feedback 💙</h3>
                  </div>
                  <button (click)="isFeedbackModalOpen.set(false)" class="p-2 hover:bg-slate-100 rounded-xl text-slate-400">
                    <mat-icon>close</mat-icon>
                  </button>
                </div>

                @if (!isFeedbackSubmitted()) {
                  <div class="space-y-8">
                    <div>
                      <p class="text-sm font-bold text-slate-700 mb-4">How would you rate your experience?</p>
                      <div class="flex justify-between items-center px-2">
                        @for (star of [1,2,3,4,5]; track star) {
                          <button 
                            (click)="feedback.rating = star"
                            [class]="'text-3xl transition-all hover:scale-125 ' + (feedback.rating >= star ? 'text-amber-400' : 'text-slate-200')"
                          >
                            <mat-icon class="text-3xl h-auto w-auto">star</mat-icon>
                          </button>
                        }
                      </div>
                    </div>

                    <div>
                      <label for="feedback-msg" class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Tell us more about your experience…</label>
                      <textarea 
                        id="feedback-msg"
                        [(ngModel)]="feedback.message"
                        rows="4"
                        class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:border-indigo-500 outline-none transition-all text-sm resize-none"
                        placeholder="Your thoughts help us improve..."
                      ></textarea>
                    </div>

                    <button 
                      (click)="submitFeedback()"
                      [disabled]="isFeedbackSubmitting() || feedback.rating === 0"
                      class="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex flex-col items-center justify-center gap-3 disabled:opacity-50 relative overflow-hidden"
                    >
                      @if (isFeedbackSubmitting()) {
                        <div class="absolute inset-0 bg-indigo-700 transition-all duration-300" [style.width.%]="isFeedbackProgress()"></div>
                        <div class="relative z-10 flex items-center gap-3">
                          <div class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Sending... {{ isFeedbackProgress() }}%
                        </div>
                      } @else {
                        Submit Feedback
                      }
                    </button>
                  </div>
                } @else {
                  <div class="py-12 text-center animate-in zoom-in duration-500">
                    <div class="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <mat-icon class="text-4xl h-auto w-auto">check_circle</mat-icon>
                    </div>
                    <h4 class="text-xl font-bold text-slate-900 mb-2">Thank you!</h4>
                    <p class="text-slate-500 text-sm">Your feedback has been submitted successfully.</p>
                  </div>
                }
              </div>
            </div>
          </div>
        }

        <!-- Tutorial Overlay -->
        @if (activeTutorialStep() !== null) {
          <div class="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <div class="absolute inset-0 bg-slate-900/80 backdrop-blur-md"></div>
            <div class="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in duration-300">
              <div class="p-8">
                <div class="flex items-center justify-between mb-8">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg">
                      <mat-icon>{{ tutorialSteps[activeTutorialStep()!].icon }}</mat-icon>
                    </div>
                    <h3 class="text-xl font-display font-bold text-slate-900">Tutorial: Step {{ activeTutorialStep()! + 1 }}</h3>
                  </div>
                  <button (click)="activeTutorialStep.set(null)" class="text-slate-400 hover:text-slate-600">
                    <mat-icon>close</mat-icon>
                  </button>
                </div>

                <div class="mb-8">
                  <h4 class="text-lg font-bold text-slate-900 mb-2">{{ tutorialSteps[activeTutorialStep()!].title }}</h4>
                  <p class="text-slate-600 leading-relaxed">{{ tutorialSteps[activeTutorialStep()!].content }}</p>
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex gap-1">
                    @for (step of tutorialSteps; track $index) {
                      <div [class]="'h-1.5 rounded-full transition-all ' + ($index === activeTutorialStep() ? 'w-8 bg-indigo-600' : 'w-2 bg-slate-200')"></div>
                    }
                  </div>
                  <button 
                    (click)="nextTutorialStep()"
                    class="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all"
                  >
                    {{ activeTutorialStep() === tutorialSteps.length - 1 ? 'Finish' : 'Next Step' }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        }
    </div>
  `,
  styles: [`
    .custom-scrollbar::-webkit-scrollbar {
      width: 6px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: transparent;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: #e2e8f0;
      border-radius: 10px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: #cbd5e1;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Dashboard {
  Role = UserRole;
  currentRole = signal<UserRole>(UserRole.ADMIN);
  currentView = signal<'overview' | 'settings' | 'support' | 'privacy'>('overview');
  isSidebarOpen = signal(false);
  
  // Settings State
  isDarkMode = signal(false);
  currentLanguage = signal('English');
  fontSize = signal('Medium');
  
  // Pending Settings (Drafts)
  pendingDarkMode = signal(false);
  pendingLanguage = signal('English');
  pendingFontSize = signal('Medium');
  
  hasUnsavedChanges = signal(false);
  isSavingSettings = signal(false);

  // Support Center State
  supportSearchQuery = signal('');
  selectedSupportCategory = signal<string | null>(null);
  activeTutorialStep = signal<number | null>(null);
  tutorialSteps = [
    { title: 'Welcome to Attendify', content: 'This tour will show you how to use the dashboard effectively.', icon: 'waving_hand' },
    { title: 'Navigation', content: 'Use the sidebar to switch between Overview, Students, and Settings.', icon: 'menu' },
    { title: 'Quick Actions', content: 'The header contains notifications and your profile settings.', icon: 'bolt' },
    { title: 'Support', content: 'You can always find help here in the Support Center.', icon: 'help' }
  ];

  supportCategories = [
    { id: 'device', name: 'Device Issues', icon: 'sensors', color: 'bg-red-100 text-red-600', desc: 'Troubleshoot hardware and connectivity' },
    { id: 'attendance', name: 'Attendance', icon: 'donut_large', color: 'bg-emerald-100 text-emerald-600', desc: 'Manage and verify attendance records' },
    { id: 'people', name: 'Students & Teachers', icon: 'groups', color: 'bg-indigo-100 text-indigo-600', desc: 'Manage user profiles and roles' },
    { id: 'security', name: 'Account & Security', icon: 'security', color: 'bg-amber-100 text-amber-600', desc: 'Password and access management' },
    { id: 'reports', name: 'Reports', icon: 'description', color: 'bg-sky-100 text-sky-600', desc: 'Export and analyze system data' }
  ];

  faqs = [
    { q: 'How do I reset my password?', a: 'Go to Settings > Account & Security to change your password.' },
    { q: 'Why is the device offline?', a: 'Check the power connection and network status in the Capture Devices section.' },
    { q: 'How to export attendance?', a: 'Admins can use the "Export CSV" button on the Overview page.' },
    { q: 'Can I edit attendance?', a: 'Teachers can use "Manual Attendance" if they have the necessary permissions.' }
  ];

  // Privacy Policy State
  expandedPrivacySections = signal<Set<string>>(new Set(['intro']));
  privacySections = [
    { id: 'intro', title: 'Introduction', icon: 'info', content: 'This system is designed to manage attendance and academic data securely for educational institutions.' },
    { id: 'collect', title: 'Information We Collect', icon: 'analytics', content: 'We collect names, emails, student IDs, grades, attendance logs, login data, and device information.' },
    { id: 'usage', title: 'How We Use the Data', icon: 'data_usage', content: 'Data is used for attendance tracking, grade calculation, performance analysis, notifications, and system improvement.' },
    { id: 'access', title: 'Who Can Access the Data', icon: 'visibility', content: 'Access is strictly role-based: Students see their own data, Teachers see their students, and Admins see all data.' },
    { id: 'security', title: 'Data Security', icon: 'lock', content: 'We use secure server sessions, encrypted data transmission, role-based authorization, and password protection.' }
  ];
  
  // Student Specific Data
  studentProfile = signal({
    name: 'Ahmed Hassan',
    id: 'STU-2024-001',
    section: 'CS-A1',
    attendance: 82,
    gpa: 3.2,
    phone: '+20 123 456 789',
    email: 'ahmed.hassan@aitu.edu.eg',
    avatar: 'https://picsum.photos/seed/ahmed/100'
  });

  studentGrades = signal([
    { subject: 'Advanced Algorithms', total: 24, present: 20, absent: 4, percent: 83 },
    { subject: 'Database Systems', total: 20, present: 18, absent: 2, percent: 90 },
    { subject: 'Software Engineering', total: 22, present: 16, absent: 6, percent: 72 },
    { subject: 'Computer Networks', total: 18, present: 15, absent: 3, percent: 83 }
  ]);

  studentUpcomingSessions = signal([
    { title: 'Database Systems', room: 'Lab 4', time: 'Tomorrow, 09:00 AM', teacher: 'Dr. Sarah' },
    { title: 'Software Engineering', room: 'Hall B', time: 'Tomorrow, 11:30 AM', teacher: 'Eng. Omar' }
  ]);

  studentAlerts = signal([
    { type: 'warning', text: 'Your attendance in Software Engineering is below 75%', icon: 'warning' },
    { type: 'info', text: 'New grade added for Database Systems', icon: 'grade' }
  ]);

  studentAttendanceTrend = signal([65, 78, 82, 75, 88, 82, 85]);
  studentHeatmapData = signal(Array.from({ length: 28 }, (_, i) => ({
    day: i + 1,
    value: Math.floor(Math.random() * 100),
    level: Math.floor(Math.random() * 4)
  })));

  private router = inject(Router);

  // Search and Filter
  searchQuery = signal('');
  
  // Selection
  selectedStudentIds = signal<Set<string>>(new Set());

  // Modals
  isAddModalOpen = signal(false);
  isEditModalOpen = signal(false);
  isAddTeacherModalOpen = signal(false);
  isHistoryModalOpen = signal(false);
  isPermissionModalOpen = signal(false);
  isNotificationOpen = signal(false);
  isTeachersListOpen = signal(false);
  isManualAttendanceModalOpen = signal(false);
  isFeedbackModalOpen = signal(false);
  isSupportChatOpen = signal(false);
  isFeedbackSubmitting = signal(false);
  isFeedbackSubmitted = signal(false);
  isFeedbackProgress = signal(0);
  
  // Form State
  newStudent = { name: '', id: '', section: '', attendance: 0 };
  editingStudent = signal<{ id: string, name: string, section: string, attendance: number, avatar: string } | null>(null);
  newTeacher = { name: '', email: '', department: '', subject: '' };
  manualAttendance = { studentId: '', status: 'Present', date: new Date().toISOString().split('T')[0] };
  feedback = { rating: 0, message: '' };
  supportMessages = signal([
    { text: 'Hello! How can we help you today?', isBot: true, time: '10:00 AM' }
  ]);
  newSupportMessage = signal('');
  isTyping = signal(false);
  teachersSearchQuery = signal('');
  selectedStudentForHistory = signal<{ 
    id: string, 
    name: string, 
    section: string, 
    attendance: number, 
    avatar: string, 
    consecutiveAbsences: number,
    weeklyData: number[],
    logs: { date: string, status: string, time: string, room: string }[] 
  } | null>(null);

  // Permissions
  permissions = signal({
    canEditAttendance: true,
    canExportData: true,
    canAddManualEntries: true,
    canViewAnalytics: true
  });

  // AI Insights
  aiInsights = signal([
    { text: 'Attendance dropped 12% this week compared to last week.', type: 'warning', icon: 'trending_down' },
    { text: 'Section B (Engineering) has the highest absence rate this month.', type: 'error', icon: 'domain_disabled' },
    { text: 'Predictive: 3 students are at high risk of failing attendance requirements.', type: 'error', icon: 'psychology' }
  ]);

  // Notifications
  notifications = signal([
    { id: 1, title: 'Device Offline', desc: 'Device in Hall 3 is offline', type: 'error', time: '5m ago', read: false, icon: 'sensors_off' },
    { id: 2, title: 'Student At Risk', desc: 'Ahmed missed 3 sessions consecutively', type: 'warning', time: '1h ago', read: false, icon: 'warning' },
    { id: 3, title: 'Bulk Upload', desc: 'Bulk upload of 450 students completed', type: 'success', time: '2h ago', read: true, icon: 'check_circle' },
    { id: 4, title: 'Attendance Update', desc: 'Teacher Sarah updated attendance for CS-A1', type: 'info', time: '4h ago', read: true, icon: 'edit' }
  ]);

  unreadNotificationsCount = computed(() => this.notifications().filter(n => !n.read).length);

  // Heatmap Data (Mock 30 days)
  heatmapData = signal(Array.from({ length: 35 }, (_, i) => ({
    day: i + 1,
    value: Math.floor(Math.random() * 100),
    level: Math.floor(Math.random() * 4) // 0 to 3 for colors
  })));

  activityFeed = signal([
    { id: 1, user: 'Admin', action: 'added 20 students', time: '10m ago', icon: 'person_add', color: 'bg-indigo-100 text-indigo-600' },
    { id: 2, user: 'Dr. Sarah', action: 'updated attendance for CS-A1', time: '1h ago', icon: 'edit', color: 'bg-emerald-100 text-emerald-600' },
    { id: 3, user: 'System', action: 'Device in Hall 3 reconnected', time: '2h ago', icon: 'sensors', color: 'bg-blue-100 text-blue-600' },
    { id: 4, user: 'Admin', action: 'modified role permissions', time: '5h ago', icon: 'security', color: 'bg-purple-100 text-purple-600' }
  ]);

  currentSession = signal({
    title: 'Advanced Algorithms',
    status: 'Started',
    startTime: '10:00 AM',
    deviceStatus: 'Online',
    room: 'Hall A'
  });

  filteredTeachers = computed(() => {
    const query = this.teachersSearchQuery().toLowerCase();
    return this.teachers().filter(t => 
      t.name.toLowerCase().includes(query) || 
      t.department.toLowerCase().includes(query) || 
      t.subject.toLowerCase().includes(query)
    );
  });

  topStudents = computed(() => [...this.students()].sort((a, b) => b.attendance - a.attendance).slice(0, 3));
  atRiskStudents = computed(() => this.students().filter(s => s.attendance < 75 || s.consecutiveAbsences >= 2));

  students = signal([
    { id: 'STU-2024-001', name: 'Ahmed Hassan', section: 'CS-A1', attendance: 92, avatar: 'https://picsum.photos/seed/ahmed/100', consecutiveAbsences: 0, weeklyData: [90, 95, 88, 92, 94] },
    { id: 'STU-2024-042', name: 'Laila Mahmoud', section: 'CS-A1', attendance: 78, avatar: 'https://picsum.photos/seed/laila/100', consecutiveAbsences: 1, weeklyData: [85, 80, 75, 78, 72] },
    { id: 'STU-2024-115', name: 'Omar Khalid', section: 'CS-B2', attendance: 95, avatar: 'https://picsum.photos/seed/omar/100', consecutiveAbsences: 0, weeklyData: [98, 92, 96, 94, 95] },
    { id: 'STU-2024-208', name: 'Sara Youssef', section: 'CS-A1', attendance: 84, avatar: 'https://picsum.photos/seed/sara/100', consecutiveAbsences: 0, weeklyData: [80, 82, 85, 84, 86] },
    { id: 'STU-2024-312', name: 'Zaid Ali', section: 'CS-B2', attendance: 65, avatar: 'https://picsum.photos/seed/zaid/100', consecutiveAbsences: 3, weeklyData: [70, 68, 65, 60, 55] }
  ]);

  teachers = signal([
    { name: 'Dr. Sarah Ahmed', email: 'sarah.a@aitu.edu', department: 'Computer Science', subject: 'Algorithms' },
    { name: 'Prof. Mohamed Ali', email: 'm.ali@aitu.edu', department: 'Information Tech', subject: 'Databases' }
  ]);

  filteredStudents = computed(() => {
    const query = this.searchQuery().toLowerCase();
    if (!query) return this.students();
    return this.students().filter(s => 
      s.name.toLowerCase().includes(query) || 
      s.id.toLowerCase().includes(query) ||
      s.section.toLowerCase().includes(query)
    );
  });

  isAllSelected = computed(() => {
    const filtered = this.filteredStudents();
    if (filtered.length === 0) return false;
    const selected = this.selectedStudentIds();
    return filtered.every(s => selected.has(s.id));
  });

  adminAnalytics = signal({
    bestSubject: { name: 'Algorithms', commitment: '96%' },
    worstRoom: { name: 'Hall B', issue: 'Frequent Disconnects' },
    topTeacher: { name: 'Dr. Sarah Ahmed', regularity: '99.2%' },
    mostAbsentSection: { name: 'CS-B2', rate: '18%' },
    atRiskCount: 12,
    deviceOfflineCount: 4
  });

  theme = computed(() => {
    const role = this.currentRole();
    const isDark = this.isDarkMode();
    
    if (role === UserRole.ADMIN) {
      return {
        sidebar: isDark ? 'bg-slate-950' : 'bg-slate-900',
        sidebarBorder: isDark ? 'border-slate-800' : 'border-slate-800',
        iconBg: 'bg-indigo-600 shadow-indigo-500/40',
        accentText: 'text-indigo-400',
        activeNav: 'bg-indigo-600 shadow-indigo-600/30',
        groupHoverText: 'group-hover:text-indigo-400',
        statusDot: 'bg-indigo-500',
        button: 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/20',
        bannerBg: isDark ? 'bg-indigo-950/30' : 'bg-indigo-50',
        bannerBorder: isDark ? 'border-indigo-900/50' : 'border-indigo-100',
        bannerBlur: 'bg-indigo-200/30',
        bannerTitle: isDark ? 'text-indigo-300' : 'text-indigo-900',
        bannerDesc: isDark ? 'text-indigo-400/80' : 'text-indigo-700/80'
      };
    } else if (role === UserRole.TEACHER) {
      return {
        sidebar: isDark ? 'bg-emerald-950' : 'bg-emerald-900',
        sidebarBorder: 'border-emerald-800',
        iconBg: 'bg-emerald-600 shadow-emerald-500/40',
        accentText: 'text-emerald-400',
        activeNav: 'bg-emerald-600 shadow-emerald-600/30',
        groupHoverText: 'group-hover:text-emerald-400',
        statusDot: 'bg-emerald-500',
        button: 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20',
        bannerBg: isDark ? 'bg-emerald-950/30' : 'bg-emerald-50',
        bannerBorder: isDark ? 'border-emerald-900/50' : 'border-emerald-100',
        bannerBlur: 'bg-emerald-200/30',
        bannerTitle: isDark ? 'text-emerald-300' : 'text-emerald-900',
        bannerDesc: isDark ? 'text-emerald-400/80' : 'text-emerald-700/80'
      };
    } else {
      // Student Theme - Blue/Sky
      return {
        sidebar: isDark ? 'bg-sky-950' : 'bg-sky-900',
        sidebarBorder: 'border-sky-800',
        iconBg: 'bg-sky-600 shadow-sky-500/40',
        accentText: 'text-sky-400',
        activeNav: 'bg-sky-600 shadow-sky-600/30',
        groupHoverText: 'group-hover:text-sky-400',
        statusDot: 'bg-sky-500',
        button: 'bg-sky-600 hover:bg-sky-700 shadow-sky-600/20',
        bannerBg: isDark ? 'bg-sky-950/30' : 'bg-sky-50',
        bannerBorder: isDark ? 'border-sky-900/50' : 'border-sky-100',
        bannerBlur: 'bg-sky-200/30',
        bannerTitle: isDark ? 'text-sky-300' : 'text-sky-900',
        bannerDesc: isDark ? 'text-sky-400/80' : 'text-sky-700/80'
      };
    }
  });

  toggleSidebar() {
    this.isSidebarOpen.update(v => !v);
  }

  stats = computed(() => {
    if (this.currentRole() === UserRole.ADMIN) {
      return [
        { label: 'Overall Attendance', value: '82%', icon: 'analytics', color: 'bg-indigo-500', trend: 'University Wide' },
        { label: 'Students At Risk', value: '12', icon: 'warning', color: 'bg-red-500', trend: 'Immediate Action' },
        { label: 'Devices Offline', value: '4', icon: 'sensors_off', color: 'bg-amber-500', trend: 'Maintenance Required' },
        { label: 'Total Students', value: this.students().length.toString(), icon: 'people', color: 'bg-sky-500', trend: '+12% This Month' }
      ];
    } else {
      return [
        { label: 'My Students', value: '186', icon: 'groups', color: 'bg-indigo-500', trend: '3 Groups' },
        { label: 'Lectures Today', value: '4', icon: 'event', color: 'bg-purple-500', trend: '2 Completed' },
        { label: 'Attendance Rate', value: '88.5%', icon: 'analytics', color: 'bg-emerald-500', trend: 'Target: 90%' },
        { label: 'Manual Logs', value: '12', icon: 'edit', color: 'bg-sky-500', trend: 'Last 30 Days' }
      ];
    }
  });

  // Student Actions
  openAddModal() {
    this.newStudent = { name: '', id: `STU-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`, section: '', attendance: 0 };
    this.isAddModalOpen.set(true);
  }

  addStudent() {
    if (this.newStudent.name && this.newStudent.section) {
      const student = {
        ...this.newStudent,
        avatar: `https://picsum.photos/seed/${this.newStudent.name}/100`,
        consecutiveAbsences: 0,
        weeklyData: [0, 0, 0, 0, 0]
      };
      this.students.update(list => [student, ...list]);
      this.closeAddModal();
    }
  }

  closeAddModal() {
    this.isAddModalOpen.set(false);
    this.newStudent = { name: '', id: '', section: '', attendance: 0 };
  }

  openEditModal(student: { id: string, name: string, section: string, attendance: number, avatar: string }) {
    this.editingStudent.set({ ...student });
    this.isEditModalOpen.set(true);
  }

  updateStudent() {
    const updated = this.editingStudent();
    if (updated) {
      this.students.update(list => list.map(s => s.id === updated.id ? { ...s, ...updated } : s));
      this.closeEditModal();
    }
  }

  closeEditModal() {
    this.isEditModalOpen.set(false);
    this.editingStudent.set(null);
  }

  // Teacher Actions
  openAddTeacherModal() {
    this.newTeacher = { name: '', email: '', department: '', subject: '' };
    this.isAddTeacherModalOpen.set(true);
  }

  addTeacher() {
    if (this.newTeacher.name && this.newTeacher.email) {
      this.teachers.update(list => [...list, { ...this.newTeacher }]);
      this.isAddTeacherModalOpen.set(false);
    }
  }

  // History Actions
  viewHistory(student: { id: string, name: string, section: string, attendance: number, avatar: string, consecutiveAbsences: number, weeklyData: number[] }) {
    this.selectedStudentForHistory.set({
      ...student,
      logs: [
        { date: '2024-02-20', status: 'Present', time: '09:05 AM', room: 'Hall A' },
        { date: '2024-02-18', status: 'Present', time: '01:12 PM', room: 'Lab 204' },
        { date: '2024-02-15', status: 'Absent', time: '-', room: 'Hall B' },
        { date: '2024-02-12', status: 'Present', time: '10:02 AM', room: 'Hall A' }
      ]
    });
    this.isHistoryModalOpen.set(true);
  }

  deleteStudent(id: string) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.students.update(list => list.filter(s => s.id !== id));
      this.selectedStudentIds.update(set => {
        const newSet = new Set(set);
        newSet.delete(id);
        return newSet;
      });
    }
  }

  // Selection Logic
  toggleSelectStudent(id: string) {
    this.selectedStudentIds.update(set => {
      const newSet = new Set(set);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  }

  toggleSelectAll() {
    const currentFiltered = this.filteredStudents();
    const currentSelected = this.selectedStudentIds();
    
    const allFilteredSelected = currentFiltered.every(s => currentSelected.has(s.id));
    
    this.selectedStudentIds.update(set => {
      const newSet = new Set(set);
      if (allFilteredSelected) {
        currentFiltered.forEach(s => newSet.delete(s.id));
      } else {
        currentFiltered.forEach(s => newSet.add(s.id));
      }
      return newSet;
    });
  }

  deleteSelectedStudents() {
    const count = this.selectedStudentIds().size;
    if (count > 0 && confirm(`Are you sure you want to delete ${count} selected students?`)) {
      const selected = this.selectedStudentIds();
      this.students.update(list => list.filter(s => !selected.has(s.id)));
      this.selectedStudentIds.set(new Set());
    }
  }

  devices = signal([
    { name: 'Main Hall A', location: 'Building 1, Floor 1', status: 'Online' },
    { name: 'Lab 204', location: 'Building 2, Floor 2', status: 'Online' },
    { name: 'Lecture Room 5', location: 'Building 1, Floor 3', status: 'Offline' }
  ]);

  activities = signal([
    { id: 1, title: 'Bulk Import Success', desc: '450 new students added to CS Department.', time: '2 hours ago', icon: 'cloud_done' },
    { id: 2, title: 'Manual Attendance', desc: 'Dr. Sarah Ahmed updated attendance for CS-A1.', time: '4 hours ago', icon: 'edit' },
    { id: 3, title: 'Device Alert', desc: 'Lecture Room 5 device went offline.', time: 'Yesterday', icon: 'warning' }
  ]);

  sessions = signal([
    { title: 'Advanced Algorithms', time: '09:00 AM - 11:00 AM', room: 'Hall A', students: 45, status: 'Completed' },
    { title: 'Database Systems', time: '01:00 PM - 03:00 PM', room: 'Lab 204', students: 32, status: 'In Progress' },
    { title: 'Web Development', time: '04:00 PM - 06:00 PM', room: 'Hall B', students: 50, status: 'Upcoming' }
  ]);

  exportData() {
    const data = this.students();
    const csvContent = "data:text/csv;charset=utf-8," 
      + "ID,Name,Section,Attendance\n"
      + data.map(s => `${s.id},${s.name},${s.section},${s.attendance}%`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "students_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  manageDevices() {
    alert('Device management module is being initialized. Please wait...');
  }

  togglePrivacySection(id: string) {
    this.expandedPrivacySections.update(set => {
      const newSet = new Set(set);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  }

  startTutorial() {
    this.activeTutorialStep.set(0);
  }

  nextTutorialStep() {
    this.activeTutorialStep.update(step => {
      if (step === null) return null;
      if (step < this.tutorialSteps.length - 1) return step + 1;
      return null;
    });
  }

  openSupport(category?: string) {
    this.currentView.set('support');
    this.selectedSupportCategory.set(category || null);
    this.isSidebarOpen.set(false);
  }

  contactSupport() {
    this.openSupport();
  }

  togglePermission(key: keyof ReturnType<typeof this.permissions>) {
    this.permissions.update(p => ({ ...p, [key]: !p[key] }));
  }

  markAllRead() {
    this.notifications.update(list => list.map(n => ({ ...n, read: true })));
  }

  submitManualAttendance() {
    const student = this.students().find(s => s.id === this.manualAttendance.studentId);
    if (student) {
      this.activityFeed.update(list => [{
        id: Date.now(),
        user: 'Dr. Sarah',
        action: `manually marked ${student.name} as ${this.manualAttendance.status}`,
        time: 'Just now',
        icon: 'rule',
        color: 'bg-amber-100 text-amber-600'
      }, ...list]);
      this.isManualAttendanceModalOpen.set(false);
    }
  }

  sendSupportMessage() {
    const text = this.newSupportMessage();
    if (!text.trim()) return;

    this.supportMessages.update(msgs => [...msgs, {
      text,
      isBot: false,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
    this.newSupportMessage.set('');

    // Simulate bot typing
    this.isTyping.set(true);
    setTimeout(() => {
      this.isTyping.set(false);
      this.supportMessages.update(msgs => [...msgs, {
        text: 'Thank you for your message. An agent will be with you shortly.',
        isBot: true,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 2000);
  }

  submitFeedback() {
    this.isFeedbackSubmitting.set(true);
    this.isFeedbackProgress.set(0);

    const interval = setInterval(() => {
      this.isFeedbackProgress.update(p => {
        if (p >= 100) {
          clearInterval(interval);
          this.isFeedbackSubmitting.set(false);
          this.isFeedbackSubmitted.set(true);
          setTimeout(() => {
            this.isFeedbackModalOpen.set(false);
            this.isFeedbackSubmitted.set(false);
            this.feedback = { rating: 0, message: '' };
          }, 2000);
          return 100;
        }
        return p + 10;
      });
    }, 200);
  }

  setRole(role: UserRole) {
    this.currentRole.set(role);
  }

  logout() {
    this.router.navigate(['/login']);
  }

  onSettingChange() {
    this.hasUnsavedChanges.set(true);
  }

  onFontSizeChange(val: string) {
    const size = val === '1' ? 'Small' : val === '2' ? 'Medium' : 'Large';
    this.pendingFontSize.set(size);
    this.onSettingChange();
  }

  saveSettings() {
    this.isSavingSettings.set(true);
    setTimeout(() => {
      // Apply pending settings to active state
      this.isDarkMode.set(this.pendingDarkMode());
      this.currentLanguage.set(this.pendingLanguage());
      this.fontSize.set(this.pendingFontSize());
      
      this.isSavingSettings.set(false);
      this.hasUnsavedChanges.set(false);
      alert('Settings saved successfully! ✅ Your changes are now active.');
    }, 1500);
  }

  logoutFromAllDevices() {
    if (confirm('Are you sure you want to logout from all other devices?')) {
      alert('Logging out from all other devices... Done! ✅');
    }
  }

  updatePassword() {
    alert('Password update module opened. Please follow the instructions sent to your email. 🔐');
  }
}

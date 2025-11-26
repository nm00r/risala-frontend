import { Component, HostListener } from '@angular/core';
import { RouterModule } from '@angular/router';

import { CommonModule } from '@angular/common';
import { AuthService, User } from '../services/auth/auth.service';

interface NavItem {
  label: string;
  route: string;
  exact?: boolean;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  logoUrl: string = '../../../assets/img/WhatsApp Image 2025-10-07 at 21.00.25_2315b5f8 1.png';
  isScrolled: boolean = false;
  isMenuOpen: boolean = false;
  isUserMenuOpen: boolean = false;
  currentUser: User | null = null;
  
  navItems: NavItem[] = [
    { label: 'الرئيسية', route: '/', exact: true },
    { label: 'الدورات', route: '/course', exact: false },
    { label: 'الاختبارات', route: '/exams', exact: false },
    { label: 'تواصل معنا', route: '/contact', exact: false }
  ];

  constructor(public authService: AuthService) {}

  ngOnInit(): void {
    // الاشتراك في حالة المستخدم
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    
      
      if (user) {

      }
    });
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-menu-wrapper')) {
      this.isUserMenuOpen = false;
    }
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }

  toggleUserMenu() {
    this.isUserMenuOpen = !this.isUserMenuOpen;
  }

  getUserInitials(): string {
    return this.authService.getUserInitials();
  }

  getUserFullName(): string {
    return this.authService.getUserFullName();
  }

  getUserEmail(): string {
    return this.authService.getUserEmail();
  }

  get isUserLoggedIn(): boolean {
    return this.authService.isLoggedIn;
  }

  logout(): void {
    if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
      this.authService.logout().subscribe({
        next: () => {
          this.isUserMenuOpen = false;
          // سيتم التوجيه تلقائياً للصفحة الرئيسية من الـ Service
        },
        error: (error) => {
          console.error('Logout error:', error);
          // حتى لو حدث خطأ، قم بتسجيل الخروج محلياً
          this.authService['clearAuthData']();
          this.isUserMenuOpen = false;
        }
      });
    }
  }
}
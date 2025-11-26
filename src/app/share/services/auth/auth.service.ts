import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

export interface User {
  userId: string;
  email: string;
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  phoneNumber?: string;
  gender?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  gender: string;
  phoneNumber: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
}

interface JWTPayload {
  nameid: string;
  email: string | string[];
  unique_name: string;
  role: string;
  sub: string;
  [key: string]: any;
}

// تخزين بيانات جميع المستخدمين
interface UsersDatabase {
  [email: string]: {
    firstName: string;
    lastName: string;
    phoneNumber?: string;
    gender?: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://nafzill-001-site1.ltempurl.com/api/Auth';
  private currentUserSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  public currentUser$ = this.currentUserSubject.asObservable();
  private readonly USERS_DB_KEY = 'usersDatabase';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  // فك تشفير JWT Token
  private decodeToken(token: string): JWTPayload | null {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }

  // حفظ بيانات المستخدم في قاعدة البيانات المحلية
  private saveUserToDatabase(email: string, firstName: string, lastName: string, phoneNumber?: string, gender?: string): void {
    if (typeof window === 'undefined') return;
    
    try {
      const dbJson = localStorage.getItem(this.USERS_DB_KEY);
      const db: UsersDatabase = dbJson ? JSON.parse(dbJson) : {};
      
      db[email.toLowerCase()] = {
        firstName,
        lastName,
        phoneNumber,
        gender
      };
      
      localStorage.setItem(this.USERS_DB_KEY, JSON.stringify(db));
    } catch (error) {
      console.error('Error saving user to database:', error);
    }
  }

  // جلب بيانات المستخدم من قاعدة البيانات المحلية
  private getUserFromDatabase(email: string): { firstName: string; lastName: string; phoneNumber?: string; gender?: string } | null {
    if (typeof window === 'undefined') return null;
    
    try {
      const dbJson = localStorage.getItem(this.USERS_DB_KEY);
      if (!dbJson) return null;
      
      const db: UsersDatabase = JSON.parse(dbJson);
      return db[email.toLowerCase()] || null;
    } catch (error) {
      console.error('Error reading user from database:', error);
      return null;
    }
  }
  private extractUserFromToken(token: string): User | null {
    const payload = this.decodeToken(token);
    if (!payload) return null;

    const email = Array.isArray(payload.email) ? payload.email[0] : payload.email;
    const userEmail = email || payload.unique_name;

    const savedData = this.getUserFromDatabase(userEmail);

    if (savedData) {

      return {
        userId: payload.nameid || payload.sub,
        email: userEmail,
        firstName: savedData.firstName,
        lastName: savedData.lastName,
        name: `${savedData.firstName} ${savedData.lastName}`,
        role: payload.role || 'Student',
        phoneNumber: savedData.phoneNumber,
        gender: savedData.gender
      };
    } else {
      // لو مفيش بيانات محفوظة (أول مرة يسجل دخول)
      const emailName = userEmail.split('@')[0];
      return {
        userId: payload.nameid || payload.sub,
        email: userEmail,
        firstName: emailName,
        lastName: '',
        name: emailName,
        role: payload.role || 'Student'
      };
    }
  }

  private getUserFromStorage(): User | null {
    if (typeof window === 'undefined' || !localStorage) {
      return null;
    }
    try {
      const userJson = localStorage.getItem('currentUser');
      if (userJson) {
        const user = JSON.parse(userJson);
        return user;
      }
      return null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  }

  get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  get isLoggedIn(): boolean {
    const loggedIn = !!this.currentUserValue && !!this.getToken();
    return loggedIn;
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials)
      .pipe(
        tap(response => {
          if (response && response.accessToken && typeof window !== 'undefined') {
           
            localStorage.setItem('accessToken', response.accessToken);
            localStorage.setItem('refreshToken', response.refreshToken);
            
            const user = this.extractUserFromToken(response.accessToken);
            
            if (user) {
              localStorage.setItem('currentUser', JSON.stringify(user));
              this.currentUserSubject.next(user);
            }
          }
        })
      );
  }

  register(data: RegisterRequest): Observable<AuthResponse> {
    const registerData = {
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword,
      firstName: data.firstName,
      lastName: data.lastName,
      gender: data.gender,
      phoneNumber: data.phoneNumber,
      createdAt: new Date().toISOString()
    };

    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, registerData)
      .pipe(
        tap(response => {
          if (response && response.accessToken && typeof window !== 'undefined') {
        
            this.saveUserToDatabase(
              data.email,
              data.firstName,
              data.lastName,
              data.phoneNumber,
              data.gender  // إضافة gender هنا
            );

            // حفظ الـ tokens
            localStorage.setItem('accessToken', response.accessToken);
            localStorage.setItem('refreshToken', response.refreshToken);
            
            // استخراج بيانات المستخدم من Token
            const user = this.extractUserFromToken(response.accessToken);
            
            if (user) {
              // تحديث البيانات من الفورم
              const completeUser: User = {
                ...user,
                firstName: data.firstName,
                lastName: data.lastName,
                name: `${data.firstName} ${data.lastName}`,
                phoneNumber: data.phoneNumber,
                gender: data.gender  // إضافة gender هنا أيضاً
              };
              
              localStorage.setItem('currentUser', JSON.stringify(completeUser));
              this.currentUserSubject.next(completeUser);
            }
          }
        })
      );
  }

  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/logout`, {})
      .pipe(
        tap(() => {
          this.clearAuthData();
        })
      );
  }

  clearAuthData(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('currentUser');
      // لا نحذف usersDatabase علشان نحتفظ بالبيانات للمرات القادمة
    }
    this.currentUserSubject.next(null);
    this.router.navigate(['/']);
  }

  getToken(): string | null {
    if (typeof window === 'undefined' || !localStorage) {
      return null;
    }
    return localStorage.getItem('accessToken');
  }

  getUserInitials(): string {
    const user = this.currentUserValue;
    if (!user) return 'U';
    
    // لو عندنا firstName و lastName
    if (user.firstName && user.lastName) {
      return (user.firstName.charAt(0) + user.lastName.charAt(0)).toUpperCase();
    }
    
    // لو عندنا firstName بس
    if (user.firstName) {
      return user.firstName.substring(0, 2).toUpperCase();
    }
    
    // افتراضي
    return user.name.substring(0, 2).toUpperCase();
  }

  getUserFullName(): string {
    const user = this.currentUserValue;
    if (!user) return '';
    
    // لو عندنا firstName و lastName
    if (user.firstName && user.lastName) {
      return `${user.firstName} ${user.lastName}`;
    }
    
    // لو عندنا firstName بس
    if (user.firstName) {
      return user.firstName;
    }
    
    return user.name;
  }

  getUserEmail(): string {
    return this.currentUserValue?.email || '';
  }

  getUserGender(): string {
    return this.currentUserValue?.gender || '';
  }
}
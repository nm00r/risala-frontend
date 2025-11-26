import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent implements OnInit {
  showFooter: boolean = true;

  constructor(private router: Router) {
  }

  ngOnInit(): void {

    this.checkRoute(this.router.url);
    
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.checkRoute(event.urlAfterRedirects);
      });
  }

  private checkRoute(url: string): void {
   
    let decodedUrl = decodeURIComponent(url);

    decodedUrl = decodedUrl.split('?')[0].split('#')[0].toLowerCase();
  
    const hideInRoutes = [
      'login', 
      'signup', 
      'register', 
      'auth',
      'تسجيل_دخول',
      'تسجيل دخول',
      'انشاء_حساب',
      'انشاء حساب'
    ];
    
    this.showFooter = !hideInRoutes.some(route => 
      decodedUrl.includes(route.toLowerCase())
    );
  
  }
}
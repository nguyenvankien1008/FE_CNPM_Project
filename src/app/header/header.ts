import { Component , HostListener } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { NgIf, AsyncPipe } from '@angular/common';
import { AuthService } from '../Core/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NgIf, RouterModule,AsyncPipe],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {

  isOpen = false;

  constructor(
    public auth: AuthService,
    private router: Router
  ) {}

  goHome() {
    if (this.router.url === '/home' || this.router.url === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      document.body.classList.remove('fade-reload'); 
      void document.body.offsetWidth; 
      document.body.classList.add('fade-reload'); 
    } else {
      this.router.navigate(['/home']).then(() => {
        window.scrollTo(0, 0); 
      });
    }
  }

 goToLogin() {
    this.router.navigate(['/login']);
  }

 goToSignin() {
    this.router.navigate(['/signup']);
  }

  goToHotel() {
  window.open('https://www.agoda.com/vi-vn/vietjetair', '_blank');
}
toggleMenu(event: MouseEvent) {
  event.stopPropagation();
  this.isOpen = !this.isOpen;
}

closeMenu() {
  this.isOpen = false;
}


@HostListener('document:click')
  closeOnOutside() {
    this.isOpen = false;
  }
  logout() {
    this.auth.logout();
    this.router.navigate(['/home']);
  }


}

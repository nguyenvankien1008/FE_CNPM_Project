import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../Core/auth.service';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterModule,CommonModule],
  templateUrl: './admin.html',
  styleUrl: './admin.scss'
})
export class Admin {

  constructor(public authService: AuthService, public router: Router, private cdr: ChangeDetectorRef
) {}

  isServiceOpen = false;



toggleServiceMenu(event?: MouseEvent) {
  if (event) {
    event.stopPropagation();
  }

  this.isServiceOpen = !this.isServiceOpen;
}

  flights1() {
    this.router.navigate(['/admin/flights']);
  }

  users1() {
    this.router.navigate(['/admin/users']);
  }

  baggage() {
    this.router.navigate(['/admin/flights/add/baggage']);
  }

  meal() {
    this.router.navigate(['/admin/flights/add/meal']);
  }

  insurance() {
    this.router.navigate(['/admin/flights/add/insurance']);
  }
 seat() {
    this.router.navigate(['/admin/flights/add/seat']);
  }

}

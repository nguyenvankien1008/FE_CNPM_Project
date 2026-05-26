import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-callback',
  standalone: true,
  template: `<p>Đang đăng nhập...</p>`
})
export class Callback implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const token =
      this.route.snapshot.queryParamMap.get('token');

    if (token) {
      localStorage.setItem('access_token', token);
      this.router.navigate(['/']);
    } else {
      this.router.navigate(['/login']);
    }
  }
}

import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NgIf, AsyncPipe } from '@angular/common'; // <-- Thêm AsyncPipe
import { AuthService } from '../Core/auth.service';

@Component({
  selector: 'app-log-in',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, NgIf],
  templateUrl: './log-in.html',
  styleUrls: ['./log-in.scss'],
})
export class LogIn implements OnInit {
  form: FormGroup;
  serverError = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    public router: Router,
    public authService: AuthService
  ) {
    this.form = this.fb.group({
      email: ['', Validators.required],
      password: ['', Validators.required]
    });
  }



  ngOnInit(): void {

  // Nếu đã login thì không cho vào trang login nữa
  if (this.authService.isTokenValid()) {
    this.router.navigate(['/home'], { replaceUrl: true });
    return;
  }

  const oauthToken = new URLSearchParams(window.location.search).get('token');
  if (oauthToken) {
    this.authService.loginWithToken(oauthToken);
    this.router.navigate(['/home'], { replaceUrl: true });
  }
}



 onLogin() {
  if (this.form.invalid) return;

  this.http.post<any>(
    'http://localhost:8095/api/auth/login',
    this.form.value
  ).subscribe({
    next: (res) => {
      this.authService.loginWithToken(res.token);

      // phân quyền
      if (res.role === 'ROLE_ADMIN') {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/home']);
      }
    },
    error: () => {
      this.serverError = 'Sai username hoặc password';
    }
  });
}


  loginGoogle() {
  window.location.href = 'http://localhost:8095/oauth2/authorization/google?prompt=select_account';
}


  goToRegister() {
    this.router.navigate(['/SignIn']);
  }
}

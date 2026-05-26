import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http'; // ✅ cần import HttpClient

@Component({
  selector: 'app-sign-in',
  standalone: true, // nếu dùng standalone component
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './sign-in.html',
  styleUrls: ['./sign-in.scss'], // ✅ phải styleUrls, không phải styleUrl
})
export class SignIn implements OnInit {
  form!: FormGroup;
  loading = false;

  constructor(private fb: FormBuilder, private http: HttpClient) {} // ✅ inject HttpClient

  ngOnInit(): void {
    this.form = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      agree: [false, Validators.requiredTrue],
    }, { validator: this.passwordMatchValidator }); // optional: check confirmPassword
  }

  get f() {
    return this.form.controls;
  }

  passwordMatchValidator(group: FormGroup) {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return pass === confirm ? null : { mismatch: true };
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const data = this.form.value;
// this.http.post('http://localhost:8095/api/auth/register', data, { withCredentials: true })
//       .subscribe({
//         next: (res) => {
//           console.log('Đăng ký thành công', res);
//           // Optional: redirect sang login page
//         },
//         error: (err) => console.error('Lỗi đăng ký', err)
//       });
this.http.post(
  'http://localhost:8095/api/auth/register',
  data,
  {
    withCredentials: true,
    responseType: 'text'   // 👈 QUAN TRỌNG
  }
)
.subscribe({
  next: (res) => {
    console.log('Đăng ký thành công:', res);
    alert(res); // hiển thị luôn message từ backend
  },
  error: (err) => {
    console.error('Lỗi đăng ký', err);
  }
});
  }
}

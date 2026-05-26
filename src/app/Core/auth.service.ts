import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private _isLoggedIn$ = new BehaviorSubject<boolean>(false);
  isLoggedIn$ = this._isLoggedIn$.asObservable();

  private _userProfile: any = null;

  constructor() {
    if (this.isTokenValid()) {
      const token = localStorage.getItem('access_token')!;
      this._userProfile = this.decodeToken(token);
      this._isLoggedIn$.next(true);
    }
  }

  loginWithToken(token: string) {
    localStorage.setItem('access_token', token);
    this._userProfile = this.decodeToken(token);
    this._isLoggedIn$.next(true); // ⚠️ NGAY LẬP TỨC
  }

  logout() {
    localStorage.removeItem('access_token');
    this._isLoggedIn$.next(false);
    this._userProfile = null;
  }

  get user() {
    return this._userProfile;
  }

  private decodeToken(token: string) {
    try {
      const payload = token.split('.')[1];
      const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');

      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );

      return JSON.parse(jsonPayload);
    } catch {
      return null;
    }
  }

  isTokenValid(): boolean {
    const token = localStorage.getItem('access_token');
    if (!token) return false;

    try {
      const payload = this.decodeToken(token);
      return payload?.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  }
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private API = 'http://localhost:8095/api/admin/users';

  constructor(private http: HttpClient) {}

  private authHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    };
  }

  // 🔍 GET + SEARCH + PAGING
  getUsers(params?: any) {
    return this.http.get<any>(
      `${this.API}`,
      { ...this.authHeaders(), params }
    );
  }

  // ➕ CREATE
  createUser(data: any) {
    return this.http.post(
      `${this.API}`,
      data,
      this.authHeaders()
    );
  }

  // ✏️ UPDATE
  updateUser(id: number, data: any) {
    return this.http.put(
      `${this.API}/${id}`,
      data,
      this.authHeaders()
    );
  }

  // ❌ DELETE
  deleteUser(id: number) {
    return this.http.delete(
      `${this.API}/${id}`,
      this.authHeaders()
    );
  }
}

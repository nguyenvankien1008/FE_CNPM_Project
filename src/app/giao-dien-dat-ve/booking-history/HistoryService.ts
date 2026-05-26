import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HistoryService {

  private API = 'http://localhost:8095/api/history';

  constructor(private http: HttpClient) {}


  getMyHistory() {
  const token = localStorage.getItem('token');

  return this.http.get<any[]>(`${this.API}/my-bookings`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}
cancelBooking(bookingId: number) {
  return this.http.put(`/api/bookings/${bookingId}/cancel`, {});
}
}

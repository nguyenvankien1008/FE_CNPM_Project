import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FlightService {
  private API = 'http://localhost:8095/api/admin';

  constructor(private http: HttpClient) {}

  private authHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    };
  }

  getFlights(params?: any) {
    return this.http.get<any>(
      `${this.API}/search`,
      { ...this.authHeaders(), params }
    );
  }

  getSchedules() {
    return this.http.get<any[]>(
      `${this.API}/schedule`,
      this.authHeaders()
    );
  }

  //   hàm lấy chi tiết lịch bay/chuyến bay phục vụ cho việc sửa
  getScheduleById(id: number) {
    return this.http.get<any>(
      `${this.API}/schedules/${id}`,
      this.authHeaders()
    );
  }

  toggleStatus(scheduleId: number, status: string) {
    return this.http.put(
      `${this.API}/schedule/${scheduleId}/status`,
      { status },
      this.authHeaders()
    );
  }

  deleteFlight(id: number) {
    return this.http.delete(
      `${this.API}/flights/${id}`,
      this.authHeaders()
    );
  }

  createFlight(data: any) {
    return this.http.post(
      `${this.API}/schedules`,
      data,
      this.authHeaders()
    );
  }

  //  hàm cập nhật dữ liệu lịch bay (PUT request gửi lên be)
  updateSchedule(id: number, data: any) {
    return this.http.put(
      `${this.API}/schedules/${id}`,
      data,
      this.authHeaders()
    );
  }

  flightChanged = new Subject<void>();

  deleteSchedule(id: number) {
    return this.http.delete(
      `${this.API}/schedules/${id}`,
      this.authHeaders()
    );
  }
}
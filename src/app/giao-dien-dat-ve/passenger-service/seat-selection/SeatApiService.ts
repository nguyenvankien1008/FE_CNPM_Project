import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class SeatApiService {

  private baseUrl = 'http://localhost:8095/api/seats';

  constructor(private http: HttpClient) {}

  getSeats(scheduleId:number){
    return this.http.get<any[]>(`${this.baseUrl}/${scheduleId}`);
  }

  // holdSeat(seatId: number) {
  //   return this.http.post(`${this.baseUrl}/hold/${seatId}`, {});
  // }
holdSeat(seatId: number) {
  return this.http.post(`${this.baseUrl}/hold/${seatId}?userId=1`, {});
}

  bookSeat(seatId: number) {
    return this.http.post(`${this.baseUrl}/book/${seatId}`, {});
  }
}

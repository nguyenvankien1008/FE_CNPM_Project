import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class SeatService {

 private API="http://localhost:8095/api/seats";

  constructor(private http:HttpClient){}

  // lấy ghế theo scheduleId
  getSeats(scheduleId:number){
    return this.http.get<any[]>(`${this.API}/${scheduleId}`);
  }

  // holdSeat(seatId:number){
  //   return this.http.post(`${this.API}/hold/${seatId}`,{});
  // }
holdSeat(seatId: number, userId: number) {
  return this.http.post(
    `${this.API}/hold/${seatId}`,
    null,
    {
      params: { userId: userId }
    }
  );
}
  // bookSeat(seatId:number){
  //   return this.http.post(`${this.API}/book/${seatId}`,{});
  // }
bookSeats(seatIds: number[]) {
  return this.http.post(`${this.API}/book`, seatIds);
}
}

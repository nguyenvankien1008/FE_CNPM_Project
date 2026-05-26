import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Service {

   private API = "http://localhost:8095/api/services";

  constructor(private http: HttpClient) {}

  getBaggages(){
    return this.http.get<any[]>(`${this.API}/baggage`);
  }

  getMeals(){
    return this.http.get<any[]>(`${this.API}/meal`);
  }

  getInsurance(){
    return this.http.get<any[]>(`${this.API}/insurance`);
  }

}

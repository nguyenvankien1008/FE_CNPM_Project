import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FlightSearchRequest } from './FlightSearchRequest';
@Injectable({
  providedIn: 'root'
})
export class FlightServiceUser {

  private apiUrl = 'http://localhost:8095/api/user/flights';

  constructor(private http: HttpClient) {}

  searchFlights(request: FlightSearchRequest): Observable<any[]> {
    return this.http.post<any[]>(
      `${this.apiUrl}/search`,
      request
    );
  }
}

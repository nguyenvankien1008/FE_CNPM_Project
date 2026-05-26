import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  constructor(private http: HttpClient) {}

  getAllPayments() {
    return this.http.get<any[]>('http://localhost:8095/api/payment/list');
  }
searchOrders(orderCode?: string, status?: string) {
  return this.http.get<any[]>('http://localhost:8095/api/payment/search', {
    params: {
      orderCode: orderCode || '',
      status: status || ''
    }
  });
}

filterByStatus(status: string) {
  return this.http.get<any[]>(
    'http://localhost:8095/api/payment/filter-by-status',
    { params: { status } }
  );
}
}

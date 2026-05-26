
import { Component, OnInit,  ChangeDetectorRef,ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.html',
  styleUrl: './reports.scss',
changeDetection: ChangeDetectionStrategy.OnPush
})
export class Reports implements OnInit {

  summary: any = {};
  topFlights: any[] = [];
  monthlyRevenue: any[] = [];

  constructor(private http: HttpClient,private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadSummary();
    this.loadTopFlights();
    this.loadRevenueMonth();
  }

  // ===== SUMMARY =====
  loadSummary() {
    this.http.get<any>('http://localhost:8095/api/admin/reports/summary')
      .subscribe(res => {
        console.log("SUMMARY =", res);
        this.summary = res;
        this.cdr.detectChanges();

      });
  }


normalizeRevenue() {
  const full = [];

  for (let i = 1; i <= 12; i++) {
    const found = this.monthlyRevenue.find(m => m[0] === i);
    full.push([i, found ? found[1] : 0]);
  }

  this.monthlyRevenue = full;
}
  // ===== TOP FLIGHTS =====
  loadTopFlights() {
    this.http.get<any[]>('http://localhost:8095/api/admin/reports/top-flights')
      .subscribe(res => {
        console.log("TOP FLIGHTS =", res);
        this.topFlights = res;
        this.cdr.detectChanges();

      });
  }

  // ===== REVENUE MONTH =====
  loadRevenueMonth() {
    this.http.get<any[]>('http://localhost:8095/api/admin/reports/revenue-month')
      .subscribe(res => {
         this.monthlyRevenue = this.fillMissingMonths(res);
this.normalizeRevenue();
        this.cdr.detectChanges();

      });
  }

fillMissingMonths(data: any[]): any[] {
  const result = [];

  for (let i = 1; i <= 12; i++) {
    const found = data.find(m => m[0] === i);
    result.push(found ? found : [i, 0]);
  }

  return result;
}
getMaxRevenue(): number {
  return Math.max(...this.monthlyRevenue.map(m => m[1]), 1);
}
  formatPrice(value: number) {
    return value?.toLocaleString('vi-VN') + ' đ';
  }

  viewDetail(f: any) {
    console.log("Chi tiết:", f);
  }
}

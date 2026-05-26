import { Component, OnInit,  ChangeDetectorRef,ChangeDetectionStrategy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
changeDetection: ChangeDetectionStrategy.OnPush
})
export class Dashboard implements OnInit {

  dashboard: any = {
    totalFlights: 0,
    totalUsers: 0,
    todayOrders: 0,
    todayRevenue: 0,
    activities: []
  };

  todayFlights: any[] = [];
  recentBookings: any[] = [];
  revenue7Days: any[] = [];

  loading = true;
  maxRevenue = 1;

  constructor(private http: HttpClient,private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {
    this.loadDashboard();
    this.loadTodayFlights();
    this.loadRecentBookings();
    this.loadRevenue7Days();
  }

  // ================= DASHBOARD =================
  loadDashboard() {
    this.http.get<any>('http://localhost:8095/api/admin/dashboard')
      .subscribe({
        next: (res) => {

          this.dashboard = {
            totalFlights: res?.totalFlights || 0,
            totalUsers: res?.totalUsers || 0,
            todayOrders: res?.todayOrders || 0,
            todayRevenue: res?.todayRevenue || 0,
            activities: res?.activities || []
          };

          this.loading = false;
        },
        error: () => this.loading = false


      });
  }

  // ================= TODAY FLIGHTS =================
  loadTodayFlights() {
    this.http.get<any[]>('http://localhost:8095/api/admin/dashboard/today-flights')
      .subscribe({
        next: (res) => {

          // FIX Object[] → DTO chuẩn
          this.todayFlights = (res || []).map((r: any) => ({
            flightCode: r.flightCode,
            departure: r.departure,
            arrival: r.arrival,
            total: r.total
          }));
        },
        error: () => this.todayFlights = []
      });
  }

  // ================= RECENT BOOKINGS =================
  loadRecentBookings() {
    this.http.get<any[]>('http://localhost:8095/api/admin/dashboard/recent-bookings')
      .subscribe({
        next: (res) => {
          this.recentBookings = res || [];
        },
        error: () => this.recentBookings = []
      });
  }

  // ================= REVENUE =================
  loadRevenue7Days() {
    this.http.get<any[]>('http://localhost:8095/api/admin/dashboard/revenue-7days')
      .subscribe({
        next: (res) => {

          this.revenue7Days = res || [];
        this.cdr.detectChanges();

          this.maxRevenue = Math.max(
            ...this.revenue7Days.map(r => Number(r[1] || 0))

          );
        },
        error: () => this.revenue7Days = []


      });
  }

  // ================= FORMAT =================
  formatPrice(value: number): string {
    return value ? value.toLocaleString('vi-VN') + ' đ' : '0 đ';
  }

  // ================= STATUS =================
  getStatusClass(status: string): string {
    return status ? status.toLowerCase() : '';
  }
}

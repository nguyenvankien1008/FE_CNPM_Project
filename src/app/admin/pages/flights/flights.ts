import { FlightService } from './FlightService';
import { Component, OnInit,ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { HttpHeaders } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-flights',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './flights.html',
  styleUrl: './flights.scss',
changeDetection: ChangeDetectionStrategy.OnPush
})
export class Flights implements OnInit {

  flights: any[] = [];

  constructor(private http: HttpClient,private flightService: FlightService,private router: Router,private cdr: ChangeDetectorRef) {}

private destroy$ = new Subject<void>();
//   ngOnInit(): void {
//     // this.loadFlights();
// this.searchFlights();
//  this.flightService.flightChanged.subscribe(() => {
//   this.searchFlights();
// });
//   }


ngOnInit(): void {

  this.searchFlights();

  this.flightService.flightChanged
    .pipe(takeUntil(this.destroy$))
    .subscribe(() => {
      this.searchFlights();
    });
}

ngOnDestroy(): void {
  this.destroy$.next();
  this.destroy$.complete();
}
private authHeaders() {
  const token = localStorage.getItem('token');
  return {
    headers: new HttpHeaders({
      Authorization: `Bearer ${token}`
    })
  };
}


keyword = '';
status = '';
sort = 'basePrice';
direction = 'asc';
isSearching = false;


selectedScheduleId: number | null = null;
selectedFlight:any = null;


viewSeats(f:any){
  this.selectedScheduleId = f.scheduleId;
  this.selectedFlight = f;
}
searchFlights() {
  const params: any = {
    page: 0,
    size: 100,
    sortBy: this.sort,
    direction: this.direction
  };

  if (this.keyword?.trim()) {
    params.keyword = this.keyword.trim();
  }

  if (this.status) {
    params.status = this.status;
  }


this.flightService.getFlights(params)
  .subscribe(res => {
    console.log(res); // 👈 cực kỳ quan trọng
    this.flights = res.content || res.data || [];
        this.cdr.detectChanges();

  });
}

onKeywordChange(value: string) {
  this.keyword = value;
  this.searchFlights();
}

onStatusChange(value: string) {
  this.status = value;
  this.searchFlights();
}

onDirectionChange(value: string) {
  this.direction = value;
  this.searchFlights();
}



resetAndLoad() {
  this.keyword = '';
  this.status = '';
  this.sort = 'basePrice';
  this.direction = 'asc';

  this.searchFlights();
}




  toggleStatus(flight: any) {
    const id = flight.scheduleId || flight.id;
    if (!id) {
      console.error('Đối tượng không có ID:', flight);
      alert('Lỗi: Không tìm thấy ID chuyến bay!');
      return;
    }

    const newStatus = flight.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';

    this.flightService.toggleStatus(id, newStatus).subscribe({
      next: () => this.searchFlights(),
      error: (err) => {
        console.error('Lỗi toggle:', err);
        alert('Thao tác thất bại!');
      }
    });
  }

  // ================= EDIT =================
  editFlight(flight: any) {
    const id = flight.scheduleId || flight.id;
    if (!id) {
      alert('Không thể sửa: ID không xác định!');
      return;
    }
    this.router.navigate(['/admin/flights/edit', id]);
  }


deleteFlight(flight: any) {
  const id = flight.scheduleId; // ✅ dùng scheduleId

  if (!id) {
    alert('Không thể xóa: thiếu scheduleId!');
    return;
  }

  if (!confirm('Bạn có chắc muốn xóa lịch bay này?')) return;

  this.flightService.deleteSchedule(id).subscribe({
    next: () => {
      alert('Xóa thành công!');
      this.searchFlights();
    },
    error: (err) => {
      console.error(err);
      alert('Lỗi xóa: ' + (err.error?.message || 'Lỗi hệ thống'));
    }
  });
}
}

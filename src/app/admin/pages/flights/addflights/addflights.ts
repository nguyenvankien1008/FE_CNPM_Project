import { Component, OnInit } from '@angular/core';
import { FlightService } from '../FlightService';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router'; 

@Component({
  selector: 'app-addflights',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './addflights.html',
  styleUrls: ['./addflights.scss']
})
export class Addflights implements OnInit {
  form: any = {
    flightCode: '',
    fromAirport: '',
    toAirport: '',
    departureTime: '',
    arrivalTime: '',
    startDate: '',
    endDate: '',
    basePrice: 0,
    status: 'ACTIVE',
    frequency: 'DAILY'
  };

  error = '';
  isSubmitting = false;
  
  //  Các biến quản lý trạng thái Sửa
  isEdit = false;
  scheduleId!: number;

  constructor(
    private flightService: FlightService,
    private route: ActivatedRoute, //  Inject để lấy id từ url
    private router: Router         //  Inject để quay về trang danh sách sau khi lưu
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdit = true;
      this.scheduleId = Number(idParam);
      this.loadFlightDetail(this.scheduleId);
    }
  }

  // Hàm lấy chi tiết chuyến bay đổ ngược vào form ngModel
  loadFlightDetail(id: number) {
    this.flightService.getScheduleById(id).subscribe({
      next: (res) => {
        // Map dữ liệu từ BE trả về khớp với các trường form ngModel 
        const data = res.data || res; 
        this.form = {
          flightCode: data.flightCode || '',
          fromAirport: data.fromAirport || '',
          toAirport: data.toAirport || '',
          departureTime: data.departureTime || '',
          arrivalTime: data.arrivalTime || '',
          startDate: data.startDate || '',
          endDate: data.endDate || '',
          basePrice: data.basePrice || 0,
          status: data.status || 'ACTIVE',
          frequency: data.frequency || 'DAILY'
        };
      },
      error: (err) => {
        this.error = 'Không thể tải thông tin chuyến bay này!';
        console.error(err);
      }
    });
  }

  // Hàm xử lý chính khi nhấn nút Submit Form 
  saveFlight() {
    this.error = '';

    //  Validate cơ bản
    if (!this.form.flightCode ||
        !this.form.fromAirport ||
        !this.form.toAirport ||
        !this.form.startDate ||
        !this.form.departureTime ||
        !this.form.arrivalTime) {
      this.error = 'Vui lòng nhập đầy đủ thông tin';
      return;
    }

    if (!this.form.endDate) {
      this.form.endDate = this.form.startDate;
    }

    if (this.form.startDate > this.form.endDate) {
      this.error = 'Ngày bắt đầu phải nhỏ hơn hoặc bằng ngày kết thúc';
      return;
    }

    const dep = this.form.departureTime.split(':').map(Number);
    const arr = this.form.arrivalTime.split(':').map(Number);
    if (dep[0]*60 + dep[1] >= arr[0]*60 + arr[1]) {
      this.error = 'Giờ đến phải sau giờ đi';
      return;
    }

    this.isSubmitting = true;

    // Rẽ nhánh xử lý logic Thêm hoặc Sửa
    if (this.isEdit) {
      this.flightService.updateSchedule(this.scheduleId, this.form).subscribe({
        next: () => {
          alert('✅ Cập nhật chuyến bay thành công');
          this.flightService.flightChanged.next();
          this.router.navigate(['/admin/flights']);
        },
        error: (err) => {
          this.error = err.error?.message || 'Lỗi khi cập nhật';
          this.isSubmitting = false;
        }
      });
    } else {
      this.flightService.createFlight(this.form).subscribe({
        next: () => {
          alert('✅ Thêm chuyến bay thành công');
          this.flightService.flightChanged.next();
          this.resetForm();
        },
        error: (err) => {
          this.error = err.error?.message || 'Lỗi khi thêm';
          this.isSubmitting = false;
        }
      });
    }
  }

  resetForm() {
    this.form = {
      flightCode: '',
      fromAirport: '',
      toAirport: '',
      departureTime: '',
      arrivalTime: '',
      startDate: '',
      endDate: '',
      basePrice: 0,
      status: 'ACTIVE',
      frequency: 'DAILY'
    };
    this.error = '';
    this.isSubmitting = false;
  }
}
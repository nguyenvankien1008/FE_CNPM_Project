import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef } from '@angular/core';
import { NgZone } from '@angular/core';
import { SeatService } from '../../admin/pages/add-service/SeatService';
@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payment.html',
  styleUrls: ['./payment.scss']
})
export class Payment implements OnInit {

  flight: any;
  // passenger: any;
  seatClass: string = '';
passenger: any[] = [];
selectedSeat: any[] = [];
  totalPrice: number = 0;
  // selectedSeat: any;
  qrCode: string = '';      // Base64 QR code từ backend
  orderCode: string = '';
  signedData: string = '';
  bill: any;
  isLoading?: boolean;
startTime: number = 0;
  maxWaitTime: number = 0;

  constructor(private router: Router, private http: HttpClient,private cdr: ChangeDetectorRef ,  private zone: NgZone,private seatService: SeatService
) {}



//   ngOnInit() {
//     // Lấy bill từ router state hoặc localStorage

//     const nav = this.router.getCurrentNavigation();
//     if (nav?.extras?.state?.['bill']) {
//       this.bill = nav.extras.state['bill'];
//     } else {
//       const data = localStorage.getItem('bill');
//       if (data) this.bill = JSON.parse(data);
//     }

//     if (!this.bill) {
//       alert("Không có dữ liệu thanh toán!");
//       this.router.navigate(['/flight-search']);
//       return;
//     }
// this.passengerCount = this.bill?.passengerCount || 1;

//     this.flight = this.bill.flight;
// console.log("FLIGHT =", this.flight);
// console.log("SCHEDULE ID =", this.flight?.scheduleId);
//     // this.passenger = this.bill.passenger;
//     this.seatClass = this.bill.seatClass;
//     this.totalPrice = this.bill.price.totalPrice;
//     // this.selectedSeat = this.bill.seat;
// this.passenger = this.bill.passengers || [];
//   this.selectedSeat = this.bill.seats || [];

//     // Chuyển đổi ngày giờ
//     if (this.flight.startDate) {
//       this.flight.departureDateTime = this.parseDateSafe(this.flight.departureTime, this.flight.startDate);
//       this.flight.arrivalDateTime = this.parseDateSafe(this.flight.arrivalTime, this.flight.startDate);
//     }

//     console.log("BILL =", this.bill);
//   }
seatNumbers: string = '';

ngOnInit() {
  const nav = this.router.getCurrentNavigation();

  if (nav?.extras?.state?.['bill']) {
    this.bill = nav.extras.state['bill'];
localStorage.setItem('bill', JSON.stringify(this.bill));
  } else {
    const data = localStorage.getItem('bill');
    if (data) this.bill = JSON.parse(data);
  }

  if (!this.bill) {
    alert("Không có dữ liệu thanh toán!");
    this.router.navigate(['/flight-search']);
    return;
  }
console.log("BILL =", this.bill);
this.passenger = this.bill.passengers || [];
this.selectedSeat = this.bill.seats || [];

console.log("PASSENGERS =", this.passenger);
console.log("SEATS =", this.selectedSeat);

  this.flight = this.bill.flight;
  this.seatClass = this.bill.seatClass;
  this.totalPrice = this.bill.price.totalPrice;

  this.passengerCount = this.bill?.passengerCount || 1;
this.selectedSeat = this.bill.seats || [];

  this.seatNumbers = this.selectedSeat
    .map(s => s.seatNumber)
    .join(', ');

this.cdr.detectChanges();
}

  parseDateSafe(time: string, flightDate?: string): Date | null {
    if (!time || !flightDate) return null;
    const d = new Date(`${flightDate}T${time}:00`);
    return isNaN(d.getTime()) ? null : d;
  }

showHoldBanner: boolean = false;
timer: any;
countdown: string = '';
timeDisplay: string = '00:00';
passengerCount: number = 1;
startCountdown(expiredAt: number) {

  if (this.timer) {
    clearInterval(this.timer);
  }

  this.timer = setInterval(() => {
  this.zone.run(() => {
    const now = Date.now();
    const distance = Math.floor((expiredAt - now) / 1000);

    if (distance <= 0) {
      clearInterval(this.timer);
      this.remainingTime = 0;
      this.timeDisplay = '00:00';
      return;
    }

    this.remainingTime = distance;

    const minutes = Math.floor(distance / 60);
    const seconds = distance % 60;

    this.timeDisplay =
      String(minutes).padStart(2, '0') + ':' +
      String(seconds).padStart(2, '0');

  });
  this.cdr.detectChanges();

}, 1000);
}


formatTime(): string {
  const minutes = Math.floor(this.remainingTime / 60);
  const seconds = this.remainingTime % 60;
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}



// createBooking() {
//   const contact = this.passenger[0];

//   return this.http.post<any>('http://localhost:8095/api/bookings', {
//     scheduleId: Number(this.flight.scheduleId || this.bill.scheduleId),

//     contactName: contact?.fullName,
//     email: contact?.email,
//     phone: contact?.phone,

//     seatClass: this.seatClass,
//     passengerCount: this.passengerCount
//   });
// }
//CŨ
// createBooking() {
//   const contact = this.passenger[0];
//   const token = localStorage.getItem('token');

//   return this.http.post<any>(
//     'http://localhost:8095/api/bookings',
//     {
//       scheduleId: Number(this.flight.scheduleId || this.bill.scheduleId),
//       // passengerName: contact?.fullName,
// passengerName: (contact?.lastName ?? '') + ' ' + (contact?.firstName ?? ''),
//       email: contact?.email,
//       phone: contact?.phone,
//       seatClass: this.seatClass,
//       passengerCount: this.passengerCount
//     },
//     {
//       headers: {
//         Authorization: 'Bearer ' + token
//       }
//     }
//   );
// }

//MỚI

createPaymentRequest(bookingId: number) {
  const contact = this.passenger[0];

  return this.http.post<any>('http://localhost:8095/api/payment/create', {
    bookingId: bookingId,
    amount: this.bill.price.totalPrice,

    // passengerName: contact?.fullName,
passengerName: (contact?.lastName ?? '') + ' ' + (contact?.firstName ?? ''),
    phone: contact?.phone,
    email: contact?.email,

    flightCode: this.flight?.flightCode || '',

    // lấy tất cả ghế
    seatNumber: this.selectedSeat.map(s => s.seatNumber).join(', ')
  });
}


// createPayment() {

//   if (this.isLoading) return;
//   this.isLoading = true;

//   // 1. create booking
//   this.createBooking().subscribe({

//     next: (booking) => {

//       console.log("BOOKING CREATED:", booking);

//       // 2. create payment
//       this.createPaymentRequest(booking.bookingId)
//         .subscribe({

//           next: (res) => {

//             console.log(" PAYMENT CREATED:", res);

//             this.orderCode = res.orderCode;

//             this.qrCode = res.qrCode?.startsWith('data:image')
//               ? res.qrCode
//               : 'data:image/png;base64,' + res.qrCode;

//             const expiredAt = new Date(res.expiredAt).getTime();
//             this.startCountdown(expiredAt);
//             this.showHoldBanner = true;

//             this.startCheckingPayment();

//             this.isLoading = false;
//           },

//           error: (err) => {
//             console.error(" PAYMENT ERROR", err);
//             this.isLoading = false;
//           }
//         });
//     },

//     error: (err) => {
//       console.error(" BOOKING ERROR", err);
//       this.isLoading = false;
//     }
//   });
// }



//MỚI
createPayment() {

  const bookingId = this.bill.bookingId;

  console.log("BOOKING ID =", bookingId);

  if (!bookingId) {
    console.error("bookingId NULL");
    return;
  }

  this.createPaymentRequest(bookingId)
    .subscribe({
      next: (res) => {

        this.orderCode = res.orderCode;

        this.qrCode = res.qrCode?.startsWith('data:image')
          ? res.qrCode
          : 'data:image/png;base64,' + res.qrCode;

        const expiredAt = new Date(res.expiredAt).getTime();

        this.startCountdown(expiredAt);

        this.showHoldBanner = true;

        this.startCheckingPayment();
      },

      error: (err) => {
        console.error(err);
      }
    });
}
remainingTime: number = 0; // giây
intervalId: any;
paymentMessage: string = '';
checkInterval: any;
paymentStatus: string = 'PENDING';


startCheckingPayment() {

  if (!this.orderCode) {
    console.error("orderCode chưa có");
    return;
  }

  // clear interval cũ
  if (this.checkInterval) {
    clearInterval(this.checkInterval);
    this.checkInterval = null;
  }

  this.startTime = Date.now();
  const MAX_WAIT_TIME = 5 * 60 * 1000; // 5 phút

  this.checkInterval = setInterval(() => {

    const now = Date.now();

    // TIMEOUT
    if (now - this.startTime > MAX_WAIT_TIME) {

      clearInterval(this.checkInterval);
      this.checkInterval = null;

      alert("Hết thời gian thanh toán (BE không xác nhận)");

      this.router.navigate(['/']);

      return;
    }

this.http.get<any>(
  `http://localhost:8095/api/payment/${this.orderCode}`
).subscribe({
  next: (res) => {

    console.log(" PAYMENT RESPONSE =", res);

    if (!res) return;

    const status = res.status;

    if (status === 'PAID') {

      clearInterval(this.checkInterval);

      this.paymentStatus = 'PAID';
  this.paymentMessage = "THANH TOÁN THÀNH CÔNG";

      console.log("THANH TOÁN THÀNH CÔNG");
//SEAT
const seatIds = this.selectedSeat.map(s => s.seatId);

this.seatService.bookSeats(seatIds).subscribe({
  next: () => {
    console.log("BOOK SEATS SUCCESS");
  },
  error: (err) => {
    console.error("BOOK SEATS ERROR", err);
  }
});

      this.router.navigate(['/success']);
    }

    if (status === 'PENDING') {
      console.log(" CHỜ THANH TOÁN");
    }

    if (status === 'FAILED') {
      console.log("THANH TOÁN THẤT BẠI");
    }
  },


      error: (err) => {

        console.error("Lỗi gọi BE status:", err);

        clearInterval(this.checkInterval);
        this.checkInterval = null;

        alert("Lỗi server BE");

        this.router.navigate(['/']);
      }

    });

  }, 2000);
}
}


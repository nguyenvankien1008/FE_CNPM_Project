import { Component, OnInit, Input, EventEmitter,Output, ChangeDetectorRef,OnChanges} from '@angular/core';
import { SeatApiService } from './SeatApiService';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-seat-selection',
  standalone: true,
  imports: [ CommonModule],
  templateUrl: './seat-selection.html',
  styleUrl: './seat-selection.scss',
})
export class SeatSelection implements OnInit, OnChanges {
@Input() flight: any;
  @Input() scheduleId!: number;
@Input() seatPrice: number = 0;
// @Input() passenger: any;
@Input() passengers: any[] = [];
@Output() closeSidebar = new EventEmitter();
@Output() selectSeatEvent = new EventEmitter<any>();
currentUserId: number = 1;
close() {
  this.closeSidebar.emit();
}
 ngOnInit() {
    console.log("INIT scheduleId:", this.scheduleId);
  console.log("PASSENGERS =", this.passengers);
  this.selectedSeats = new Array(this.passengers.length).fill(null);
    if (this.scheduleId) {
      this.loadSeats();
      this.cdr.detectChanges();

    }
setInterval(() => {
    this.loadSeats();
  }, 5000);

  }
  seats: any[] = [];
  groupedSeats: any[][] = [];

  selectedSeat: any;
currentIndex: number = 0; // người đang chọn
selectedSeats: any[] = []; // lưu ghế theo từng người
  constructor(private seatApi: SeatApiService, private cdr:ChangeDetectorRef,private http: HttpClient) {}



  loadSeats() {
  this.seatApi.getSeats(this.scheduleId).subscribe({
    next: (res) => {
      console.log("DATA SEATS:", res);

      this.seats = res;
      this.groupSeats();
    },
    error: (err) => {
      console.error("API ERROR:", err);
    }
  });
}
isBooked(seat: any): boolean {
  return seat.status?.trim().toUpperCase() === 'BOOKED';
}
  // group ghế theo hàng
 groupSeats() {
  const map = new Map<number, any[]>();

  this.seats.forEach(seat => {
    const match = seat.seatNumber.match(/\d+/); // lấy số

    if (!match) return;

    const row = parseInt(match[0]);

    if (!map.has(row)) {
      map.set(row, []);
    }

    map.get(row)?.push(seat);
  });

  // sort theo hàng
  this.groupedSeats = Array.from(map.entries())
    .sort((a, b) => a[0] - b[0])
    .map(entry => entry[1]);

  console.log("groupedSeats:", this.groupedSeats);
}

  // chọn ghế
//   selectSeat(seat: any) {

//   // đã thanh toán → cấm
//   if (seat.status === 'BOOKED') return;

//   // người khác giữ → cấm
//   if (seat.status === 'HOLD' && seat.heldBy !== this.currentUserId) {
//     return;
//   }

//   // this.selectedSeat = seat;

// const alreadySelected = this.selectedSeats.some(s => s?.seatId === seat.seatId);
//   if (alreadySelected) return;

//   this.selectedSeat = seat;
//   this.selectedSeatId = seat.seatId;

//   // gọi API HOLD
//   this.seatApi.holdSeat(seat.seatId).subscribe({
//   next: () => {
//     seat.status = 'HOLD';
//     seat.heldBy = this.currentUserId;
//   },
//   error: () => {
//     alert("Không giữ được ghế!");
//   }
// });
// }


selectSeat(seat: any) {

  // đã thanh toán → cấm
  if (seat.status === 'BOOKED') return;

  // người khác giữ → cấm
  if (seat.status === 'HOLD' && seat.heldBy !== this.currentUserId) {
    return;
  }

  // ❌ không cho chọn trùng ghế
  const alreadySelected = this.selectedSeats.some(s => s?.seatId === seat.seatId);
  if (alreadySelected) return;

  // ✅ HOLD ghế
  this.seatApi.holdSeat(seat.seatId).subscribe({
    next: () => {

      seat.status = 'HOLD';
      seat.heldBy = this.currentUserId;

      // ✅ LƯU GHẾ CHO NGƯỜI HIỆN TẠI
      this.selectedSeats[this.currentIndex] = seat;

      // highlight
      this.selectedSeatId = seat.seatId;

      console.log("SELECTED SEATS =", this.selectedSeats);

      // ✅ TỰ ĐỘNG CHUYỂN NGƯỜI
      if (this.currentIndex < this.passengers.length - 1) {
        this.currentIndex++;
      }

    },
    error: () => {
      alert("Không giữ được ghế!");
    }
  });
}
  // class CSS
selectedSeatId: number | null = null;


getSeatClass(seat: any) {
  const status = seat.status?.trim().toUpperCase();

  let classes = [];

  if (status === 'BOOKED') {
    classes.push('booked');
  } else if (status === 'HOLD') {
    if (seat.heldBy === this.currentUserId) {
      classes.push('my-held');
    } else {
      classes.push('hold');
    }
  } else {
    classes.push('available');
  }

  // loại ghế
  if (seat.seatClass === 'FIRST') classes.push('red');
  else if (seat.seatClass === 'BUSINESS') classes.push('blue');
  else classes.push('purple');

  // if (seat.seatId === this.selectedSeatId) {
  //   classes.push('selected');
  // }
const isSelected =
  this.selectedSeats.some(
    s => s?.seatId === seat.seatId
  );

if (isSelected) {
  classes.push('selected');
}

  return classes;
}
hoverSeatId: number | null = null;
  hoverSeatObj: any = null;

hoverSeat(seat: any) {
  this.hoverSeatId = seat.seatId;
 this.hoverSeatObj = seat;
}

// leave
leaveSeat() {
  this.hoverSeatId = null;
  this.hoverSeatObj = null;
}

getSeatLabel(seat: any) {
  if (seat.seatClass === 'FIRST') return 'Ghế đặc biệt';
  if (seat.seatClass === 'BUSINESS') return 'Ghế chân rộng';
  return 'Ghế tiêu chuẩn';
}

trackBySeat(index: number, seat: any) {
  return seat.seatId;
}

trackByRow(index: number, row: any) {
  return index;
}
 isSeatIncomplete(): boolean {
  if (!this.selectedSeats || this.selectedSeats.length === 0) return true;
  return this.selectedSeats.some(s => s == null);
}
// confirmSeat() {

//   const validSeats = this.selectedSeats.filter(s => s != null);

//   console.log("FINAL SEATS =", validSeats);

//   if (validSeats.length !== this.passengers.length) {
//     alert("Chưa chọn đủ ghế!");
//     return;
//   }

//   this.selectSeatEvent.emit({
//     seats: validSeats,
//     flightId: this.flight?.flightId
//   });

//   this.close();
// }


getPriceFromFlight(): number {
  if (!this.flight || !this.flight.prices) return 0;

  const seatClass = this.selectedSeats[0]?.seatClass;

  return this.flight.prices?.[seatClass] || 0;
}
// confirmSeat() {

//   const validSeats = this.selectedSeats.filter(s => s != null);

//   if (validSeats.length !== this.passengers.length) {
//     alert("Chưa chọn đủ ghế!");
//     return;
//   }

//   const seatIds = validSeats.map(s => s.seatId);

//   const first = this.passengers[0];

//   const price = this.getPriceFromFlight();

// const data = {
//   seatIds: seatIds,
//   amount: price * this.passengers.length,
//   passengerName: `${first.lastName} ${first.firstName}`,
//   phone: first.phone,
//   email: first.email,
//   seatClass: validSeats[0].seatClass,
//   passengerCount: this.passengers.length
// };
// console.log("🔥 price =", price);
// console.log("🔥 flight =", this.flight);
// console.log("seatPrice =", this.seatPrice);
// console.log("passengers =", this.passengers.length);
//   console.log("🔥 CREATE BOOKING DATA =", data);

//   this.http.post('http://localhost:8095/api/booking/create-booking', data)
//     .subscribe({
//       next: (res: any) => {

//         console.log("✅ BOOKING SUCCESS =", res);

//         // 👉 chuyển sang payment
//         window.location.href = `/payment?orderCode=${res.orderCode}`;

//       },
//       error: (err) => {
//         console.error("❌ BOOKING ERROR", err);
//         alert("Tạo booking thất bại!");
//       }
//     });
// }

//Add return seat
ngOnChanges() {

  this.selectedSeats =
    new Array(this.passengers.length).fill(null);

  this.loadSeats();
}

confirmSeat() {

  const validSeats = this.selectedSeats.filter(s => s != null);

  if (validSeats.length !== this.passengers.length) {
    alert("Chưa chọn đủ ghế!");
    return;
  }

  // ✅ CHỈ gửi dữ liệu lên component cha
  this.selectSeatEvent.emit({
    seats: validSeats
  });

  this.close(); // đóng sidebar
}

goNext() {

  const data = {
    seatIds: this.selectedSeats.map(s => s.seatId),
    amount: this.seatPrice,
    passengerName: '...',
    phone: '...',
    email: '...',
    seatClass: '...',
    passengerCount: this.passengers.length
  };

  this.http.post('http://localhost:8095/api/booking/create-booking', data)
    .subscribe({
      next: (res: any) => {
        window.location.href = `/payment?orderCode=${res.orderCode}`;
      }
    });
}
}

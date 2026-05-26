import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
const BOOKING_API = 'http://localhost:8095/api/bookings';

@Component({
  selector: 'app-passenger-info',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './passenger-info.html',
  styleUrls: ['./passenger-info.scss']
})
export class PassengerInfo implements OnInit {

  flight: any;
  seatClass: string = '';
  totalPrice: number = 0;

  passenger = {
    gender: 'MALE',
    firstName: '',
    lastName: '',
    dob: '',
    nationality: 'Việt Nam',
    phone: '',
    email: '',
    idNumber: '',
    address: ''
  };

  constructor(private router: Router,
 private route: ActivatedRoute,
  private http: HttpClient
) {}


parseDateTime(dateStr: string, timeStr: string): Date | null {
  if (!dateStr || !timeStr) return null;

  let date: Date;

  if (dateStr.includes('-') && dateStr.length === 10) {
    date = new Date(dateStr);
  } else {
    const [day, monStr, yearShort] = dateStr.split('-');

    const monthMap: any = {
      JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5,
      JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11
    };

    const month = monthMap[monStr?.toUpperCase()];
    const year = 2000 + Number(yearShort);

    date = new Date(year, month, Number(day));
  }

  const [hour, minute] = timeStr.split(':').map(Number);
  date.setHours(hour, minute, 0);

  return Number.isNaN(date.getTime()) ? null : date;
}
formatDate(dateStr: string): string {
  if (dateStr.includes('-') && dateStr.length === 10) return dateStr;

  const [day, mon, year] = dateStr.split('-');

  const monthMap: any = {
    JAN: '01', FEB: '02', MAR: '03', APR: '04',
    MAY: '05', JUN: '06', JUL: '07', AUG: '08',
    SEP: '09', OCT: '10', NOV: '11', DEC: '12'
  };

  return `20${year}-${monthMap[mon]}-${day.padStart(2, '0')}`;
}
departFlight: any;
returnFlight: any;
passengerCount: number = 1;
passengers: any[] = [];
ngOnInit() {

  const state = history.state;

  console.log('PASSENGER STATE =', state);

  this.passengerCount =
    state.passengerCount || 1;

  this.passengers = Array.from(
    { length: this.passengerCount },
    () => ({
      gender: 'MALE',
      firstName: '',
      lastName: '',
      dob: '',
      nationality: 'Việt Nam',
      phone: '',
      email: '',
      idNumber: '',
      address: ''
    })
  );

  // ====================================
  // DATA TỪ FLIGHT SEARCH
  // ====================================

  this.flight =
    state.flight ||
    state.departFlight;

  this.seatClass =
    state.seatClass ||
    state.departPrice?.seatClass ||
    '';

  this.totalPrice =
    state.totalPrice || 0;

  // ====================================
  // KHÔNG CÓ DATA
  // ====================================
if (!this.flight) {

    console.error('KHÔNG CÓ FLIGHT');

    return;

  }

  // ====================================
  // PARSE DATETIME
  // ====================================

  const dep = new Date(
    `${this.flight.startDate}T${this.flight.departureTime}:00`
  );

  let arr = new Date(
    `${this.flight.startDate}T${this.flight.arrivalTime}:00`
  );

  if (arr < dep) {
    arr.setDate(arr.getDate() + 1);
  }

  this.flight.departureDateTime = dep;

  this.flight.arrivalDateTime = arr;

}
  goBack() {
    this.router.navigate(['/flight-search']);
  }



//CŨ
// createBooking() {
//   const first = this.passengers[0]; // ✅ đặt trong function

//   const data = {
//     scheduleId: this.flight.scheduleId,
//     contactName: `${first.lastName} ${first.firstName}`,
//     email: first.email,
//     phone: first.phone,
//     seatClass: this.seatClass,
//     passengerCount: this.passengerCount
//   };
// console.log("BOOKING DATA =", data);
//   return this.http.post(BOOKING_API, data); //  return
// }

// continue() {
//   const fullName = `${this.passenger.lastName} ${this.passenger.firstName}`;

createBooking() {

  const passengers = this.passengers.map((p: any, index: number) => ({
    firstName: p.firstName,
    lastName: p.lastName,
    fullName: `${p.lastName} ${p.firstName}`,

    gender: p.gender,
    // dateOfBirth: p.dob,

    // identityNumber: p.idNumber,
dob: p.dob,
  nationality: p.nationality,

  idNumber: p.idNumber,


    email: p.email,
    phone: p.phone,
    address: p.address,

    seatNumber: `A${index + 1}`,

    price: this.totalPrice / this.passengerCount
  }));
console.log("FLIGHT =", this.flight);
console.log("SCHEDULE ID =", this.flight?.scheduleId);
  const data = {
    scheduleId: this.flight.scheduleId,

    passengerName: passengers[0].fullName,

    email: passengers[0].email,
    phone: passengers[0].phone,

    seatClass: this.seatClass,
    passengerCount: this.passengerCount,

    passengers: passengers
  };

  console.log("BOOKING DATA =", data);

  return this.http.post(BOOKING_API, data);
}
//CŨ
// continue() {

//   this.createBooking().subscribe({
//     next: (booking: any) => {

//       console.log("BOOKING =", booking);

//       this.router.navigate(['/passenger-services'], {
//         state: {
//           flight: this.flight,
//           passengers: this.passengers, // ✅ full list
//           seatClass: this.seatClass,
//           totalPrice: this.totalPrice,
//           bookingId: booking.bookingId
//         }
//       });

//     },
//     error: err => console.error(err)
//   });
// }
continue() {

  const passengers = this.passengers.map((p: any, index: number) => ({
    firstName: p.firstName,
    lastName: p.lastName,
    fullName: `${p.lastName} ${p.firstName}`,

    gender: p.gender,
    dateOfBirth: p.dob,

    identityNumber: p.idNumber,

    email: p.email,
    phone: p.phone,
    address: p.address,

    seatNumber: `A${index + 1}`,
price: this.totalPrice / this.passengerCount
  }));

  const data = {
    scheduleId: this.flight.scheduleId,

    passengerName: passengers[0]?.fullName || '',

    email: passengers[0]?.email || '',
    phone: passengers[0]?.phone || '',

    seatClass: this.seatClass,
    passengerCount: this.passengerCount,

    passengers: passengers
  };

  console.log("BOOKING DATA =", data);

  this.http.post(BOOKING_API, data).subscribe({
    next: (booking: any) => {
      console.log("BOOKING =", booking);

      this.router.navigate(['/passenger-services'], {
        state: {
          flight: this.flight,

          passengers: passengers, // ✅ dùng passengers đã build

          seatClass: this.seatClass,
          totalPrice: this.totalPrice,

          bookingId: booking.bookingId
        }
      });

    },
    error: err => {
      console.error("BOOKING ERROR =", err);
    }
  });
}
}
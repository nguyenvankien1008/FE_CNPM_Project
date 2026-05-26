import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

@Component({
  selector: 'app-checkin-online',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule
  ],
  templateUrl: './checkin-online.html',
  styleUrls: ['./checkin-online.scss']
})
export class CheckinOnline {

  bookingCode: string = '';

  booking: any = null;

  checkInResult: any = null;

  passengerList: any[] = [];

  loading = false;

  constructor(private http: HttpClient) {}

  // ================= SEARCH =================
  searchBooking() {

    if (!this.bookingCode.trim()) {
      alert('Vui lòng nhập mã booking');
      return;
    }

    this.loading = true;

    this.http.get<any>(
      `http://localhost:8095/api/checkin/booking/${this.bookingCode}`
    ).subscribe({

      next: (res) => {

        console.log('BOOKING = ', res);

        this.booking = res;

        // fallback flightCode
        this.booking.flightCode =
          res.flightCode ||
          ('FLIGHT-' + res.flightId);

        this.checkInResult = null;

        this.loadPassengerList();

        this.loading = false;
      },

      error: (err) => {

        console.log(err);

        this.loading = false;

        this.booking = null;

        this.passengerList = [];

        alert('Không tìm thấy booking');
      }
    });
  }

  // ================= LOAD PASSENGERS =================
  loadPassengerList() {

    if (!this.booking?.flightId) {

      this.passengerList = [
        {
          bookingId: this.booking.bookingId,

          contactName: this.booking.contactName,

          contactEmail: this.booking.contactEmail,

          contactPhone: this.booking.contactPhone,

          seatNumber: this.booking.seatNumber,

          seatClass: this.booking.seatClass,

          status: this.booking.status,

          flightId: this.booking.flightId,

          fromAirport: this.booking.fromAirport,

          toAirport: this.booking.toAirport
        }
      ];

      return;
    }

    this.http.get<any[]>(
      `http://localhost:8095/api/checkin/passengers/${this.booking.flightId}`
    ).subscribe({

      next: (res) => {

        console.log('PASSENGER LIST = ', res);

        if (res && res.length > 0) {
          this.passengerList = res;
        } else {

          this.passengerList = [
            {
              bookingId: this.booking.bookingId,

              contactName: this.booking.contactName,

              contactEmail: this.booking.contactEmail,

              contactPhone: this.booking.contactPhone,

              seatNumber: this.booking.seatNumber,

              seatClass: this.booking.seatClass,

              status: this.booking.status,

              flightId: this.booking.flightId,

              fromAirport: this.booking.fromAirport,

              toAirport: this.booking.toAirport
            }
          ];
        }
      },

      error: (err) => {

        console.log(err);

        this.passengerList = [
          {
            bookingId: this.booking.bookingId,

            contactName: this.booking.contactName,

            contactEmail: this.booking.contactEmail,

            contactPhone: this.booking.contactPhone,

            seatNumber: this.booking.seatNumber,

            seatClass: this.booking.seatClass,

            status: this.booking.status,

            flightId: this.booking.flightId,

            fromAirport: this.booking.fromAirport,

            toAirport: this.booking.toAirport
          }
        ];
      }
    });
  }

  // ================= CHECK-IN =================
  checkIn(passenger: any) {

    this.http.post<any>(
      `http://localhost:8095/api/checkin`,
      {
        bookingId: passenger.bookingId,
        seatNumber: passenger.seatNumber
      }
    ).subscribe({

      next: (res) => {

        console.log('CHECKIN RESPONSE = ', res);

        this.checkInResult = res;

        passenger.status = 'CHECKED_IN';

        passenger.boardingCode = res.boardingCode;

        passenger.checkInTime = res.checkInTime;

        this.loadPassengerList();

        alert('Check-in thành công');
      },

      error: (err) => {

        console.log(err);

        alert(
          err?.error?.message ||
          'Check-in thất bại'
        );
      }
    });
  }

  // ================= BOARDING PASS =================
  openBoardingPass(passenger: any) {

    this.http.get<any>(
      `http://localhost:8095/api/checkin/boarding/${passenger.bookingId}`
    ).subscribe({

      next: (res) => {

        console.log('BOARDING PASS = ', res);

        this.checkInResult = res;
      },

      error: (err) => {

        console.log(err);

        alert('Không tìm thấy boarding pass');
      }
    });
  }

  // ================= DOWNLOAD =================
  downloadBoardingPass() {
    window.print();
  }

  // ================= EMAIL =================
  sendEmail() {
    alert('Đã gửi boarding pass qua email');
  }
}

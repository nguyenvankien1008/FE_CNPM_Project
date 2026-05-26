import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistoryService } from './HistoryService';
@Component({
  selector: 'app-booking-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking-history.html',
  styleUrl: './booking-history.scss',
})
export class BookingHistory implements OnInit {

  bookings: any[] = [];

airportMap: any = {

  HAN: 'Hà Nội',
  SGN: 'TP. Hồ Chí Minh',
  DAD: 'Đà Nẵng',
  CXR: 'Nha Trang',
  PQC: 'Phú Quốc',
  HUI: 'Huế',
  HPH: 'Hải Phòng',
  VII: 'Vinh',
  VCA: 'Cần Thơ'

};
  constructor(private historyService: HistoryService) {}

  ngOnInit() {
    this.loadHistory();
  }

getAirportName(code: string): string {

  if (!code) return '';

  return this.airportMap[code] || code;
}
filteredBookings: any[] = [];

selectedFilter: string = 'ALL';

loadHistory() {

  this.historyService.getMyHistory().subscribe({

    next: (res) => {

      console.log("HISTORY FROM BE =", res);

      this.bookings = res.map((item: any) => ({

        bookingId: item.bookingId,

        fromAirport:
          item.fromAirport ??
          item.departure ??
          item.from,

        toAirport:
          item.toAirport ??
          item.arrival ??
          item.to,

        contactName: item.contactName,

        totalPrice:
          item.totalPrice ??
          item.price,

        status: item.status,

        createdAt: item.createdAt,

        // IMPORTANT
        flightCode:
          item.flightCode ??
          item.code,

        seatNumber:
          item.seatNumber ??
          item.seatNo,

        seatClass:
          item.seatClass,

        contactPhone:
          item.contactPhone,

        contactEmail:
          item.contactEmail,

        paidAt:
          item.paidAt

      }));

      this.applyFilter();

    },

    error: (err) => {
      console.error("LOAD HISTORY ERROR", err);
    }

  });

}
  getStatusClass(status: string) {
    return status.toLowerCase();
  }

selectedBooking: any = null;

viewDetail(item: any) {
  this.selectedBooking = item;
}


setFilter(status: string) {

  this.selectedFilter = status;

  this.applyFilter();
}

applyFilter() {

  if (this.selectedFilter === 'ALL') {

    this.filteredBookings = this.bookings;

  } else {

    this.filteredBookings = this.bookings.filter(
      b => b.status === this.selectedFilter
    );

  }
}

cancelBooking(booking: any) {

  if (!confirm("Bạn có chắc muốn huỷ vé này không?")) return;

  this.historyService.cancelBooking(booking.bookingId).subscribe({
    next: () => {

      // update UI luôn (không cần reload BE)
      booking.status = 'CANCELLED';

      this.applyFilter();

      alert("Huỷ vé thành công!");

    },
    error: (err) => {
      console.error(err);
      alert("Huỷ vé thất bại!");
    }
  });
}

printTicket(booking: any) {

  const printContent = `
    <div style="font-family: Arial; padding: 20px;">

      <h2 style="color:#2563eb;">
        VÉ MÁY BAY
      </h2>

      <hr>

      <p>
        <b>Mã booking:</b>
        ${booking.bookingId}
      </p>

      <p>
        <b>Số hiệu chuyến bay:</b>
        ${booking.flightCode || '---'}
      </p>

      <p>
        <b>Điểm đi:</b>
        ${this.getAirportName(booking.fromAirport)}
        (${booking.fromAirport})
      </p>

      <p>
        <b>Điểm đến:</b>
        ${this.getAirportName(booking.toAirport)}
        (${booking.toAirport})
      </p>

      <p>
        <b>Hành khách:</b>
        ${booking.contactName || ''}
      </p>

      <p>
        <b>Số ghế:</b>
        ${booking.seatNumber || '---'}
      </p>

      <p>
        <b>Hạng ghế:</b>
        ${booking.seatClass || '---'}
      </p>

      <p>
        <b>SĐT:</b>
        ${booking.contactPhone || '---'}
      </p>

      <p>
        <b>Email:</b>
        ${booking.contactEmail || '---'}
      </p>

      <p>
        <b>Ngày đặt:</b>
        ${new Date(booking.createdAt).toLocaleString('vi-VN')}
      </p>

      <p>
        <b>Trạng thái:</b>
        ${booking.status}
      </p>

      <hr>

      <h3 style="color:#dc2626;">
        Tổng tiền:
        ${Number(booking.totalPrice).toLocaleString('vi-VN')} VND
      </h3>

    </div>
  `;

  const popup = window.open(
    '',
    '_blank',
    'width=700,height=700'
  );

  popup?.document.write(printContent);

  popup?.document.close();

  popup?.print();
}
}

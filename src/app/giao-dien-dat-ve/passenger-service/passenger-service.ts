// import { MealSelection } from './meal-selection/meal-selection';
// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router } from '@angular/router';
// import { ActivatedRoute } from '@angular/router';
// import { RouterModule } from '@angular/router';
// import { BaggageSelection } from './baggage-selection/baggage-selection';
// import { InsuranceSelection } from './insurance-selection/insurance-selection';
// import { SeatSelection } from './seat-selection/seat-selection';
// @Component({
//   selector: 'app-passenger-service',
//   standalone: true,
//   imports: [CommonModule,RouterModule,BaggageSelection ,MealSelection,InsuranceSelection,SeatSelection],
//   templateUrl: './passenger-service.html',
//   styleUrl: './passenger-service.scss',
// })
// export class PassengerService implements OnInit {
// showBaggage = false;
// showMeal = false;
// showInsurance = false;
// showSeat=false;

//   flight: any;
//   seatClass: string = '';
//   passenger: any;

//   basePrice: number = 0;
//   servicePrice: number = 0;
//   totalPrice: number = 0;


//   selectedSeat: any;
// selectedBaggage:any;

//   seatPrice: number = 0;
//   baggagePrice: number = 0;
//   mealPrice: number = 0;
//   insurancePrice: number = 0;
// passengerCount: number = 1;
// selectedSeats: any[] = [];
//   constructor(private router: Router,
// private route: ActivatedRoute) {}
// services: any[] = [];

// parseFlight(flight: any) {
//   const dep = this.parseDateSafe(flight.departureTime, flight.flightDate);
//   const arr = this.parseDateSafe(flight.arrivalTime, flight.flightDate);

//   return {
//     flight,
//     departureTime: dep,
//     arrivalTime: arr
//   };
// }

// isValidDate(d: any): boolean {
//   return d instanceof Date && !Number.isNaN(d.getTime());
// }


// parseDateSafe(time: string, flightDate?: string): Date | null {
//   if (!time) return null;
//   if (!flightDate) {
//     console.warn('flightDate undefined, cannot parse time', time);
//     return null;
//   }

//   const d = new Date(`${flightDate}T${time}:00`);
//   return isNaN(d.getTime()) ? null : d;
// }
// passengers: any[] = [];
// bookingId: number = 0;
// ngOnInit() {
//   const state = history.state;
// this.bookingId = state.bookingId;
// console.log("BOOKING ID RECEIVED =", this.bookingId);

// this.passengerCount = state.passengerCount || 1;
//   if (!state?.flight) {
//     this.router.navigate(['/flight-search']);
//     return;
//   }

//   const flight = state.flight;

//   this.flight = {
//     ...flight,
//     departureDateTime: this.parseDateSafe(flight.departureTime, flight.startDate),
//     arrivalDateTime: this.parseDateSafe(flight.arrivalTime, flight.startDate) // hoặc endDate nếu arrival ngày khác
//   };

//   this.seatClass = state.seatClass;
//   // this.passenger = state.passenger;
//   this.passengers = state.passengers || [];

//   this.basePrice = state.totalPrice;
//   this.totalPrice = this.basePrice;

//   console.log("FLIGHT FIX:", this.flight);
// }
//   // TÍNH GIÁ GHẾ

//   calculateSeatPrice() {
//     if (!this.selectedSeat) {
//       this.seatPrice = 0;
//     } else {
//       switch (this.selectedSeat.seatClass) {
//         case 'FIRST':
//           this.seatPrice = 500000;
//           break;
//         case 'BUSINESS':
//           this.seatPrice = 300000;
//           break;
//         case 'ECONOMY':
//           this.seatPrice = 100000;
//           break;
//         default:
//           this.seatPrice = 0;
//       }
//     }

//     this.updateTotal();
//   }

// addBaggage(b: any) {
//   this.baggagePrice = b.price;

//   this.services = this.services.filter(s => s.type !== 'baggage');

//   this.services.push({
//     type: 'baggage',
//     name: b.name || 'Hành lý ký gửi',
//     price: b.price
//   });

//   this.updateTotal();
// }
//  openMealSelection(){
//   this.showMeal = true;
// }

// selectedScheduleId!: number;




// openSeatSelection() {
//   console.log("FLIGHT:", this.flight);
//   console.log("scheduleId:", this.selectedScheduleId);

//   this.selectedScheduleId = this.flight?.scheduleId;
//   this.showSeat = true;
// }


// onSeatSelected(event: any) {

//   this.selectedSeats = event.seats;

//   // reset service cũ
//   this.services = this.services.filter(s => s.type !== 'seat');

//   this.seatPrice = 0;

//   this.selectedSeats.forEach((seat: any, index: number) => {

//     this.seatPrice += seat.price; // cộng tiền từng ghế

//     this.services.push({
//       type: 'seat',
//       name: `HK${index + 1}: Ghế ${seat.seatNumber}`,
//       price: seat.price
//     });

//   });

//   this.updateTotal();
//   this.showSeat = false;

//   console.log("FINAL SEATS:", this.selectedSeats);
// }
//   toggleInsurance() {
//     this.insurancePrice = this.insurancePrice === 0 ? 44000 : 0;
//     this.updateTotal();
//   }
// addMeal(m: any) {
//   this.mealPrice = m.price;

//   this.services = this.services.filter(s => s.type !== 'meal');

//   this.services.push({
//     type: 'meal',
//     name: m.name || 'Suất ăn',
//     price: m.price
//   });

//   this.updateTotal();
// }


// openInsuranceSelection(){
//   this.showInsurance = true;
// }
// addInsurance(i: any) {
//   this.insurancePrice = i.price;

//   this.services = this.services.filter(s => s.type !== 'insurance');

//   this.services.push({
//     type: 'insurance',
//     name: i.name || 'Bảo hiểm',
//     price: i.price
//   });

//   this.updateTotal();
// }
//   // TỔNG TIỀN


//   updateTotal() {
//   this.servicePrice =
//     this.seatPrice +
//     this.baggagePrice +
//     this.mealPrice +
//     this.insurancePrice;

//   this.totalPrice = this.basePrice + this.servicePrice;
// }


//  removeService(s: any) {
//   this.services = this.services.filter(x => x !== s);

//   if (s.type === 'seat') this.seatPrice = 0;
//   if (s.type === 'baggage') this.baggagePrice = 0;
//   if (s.type === 'meal') this.mealPrice = 0;
//   if (s.type === 'insurance') this.insurancePrice = 0;

//   this.updateTotal();
// }

// formatTime(time: string): string {
//   if (!time) return '';

//   const date = new Date(time);
//   return date.toLocaleTimeString('vi-VN', {
//     hour: '2-digit',
//     minute: '2-digit'
//   });
// }
// formatDate(time: string): string {
//   if (!time) return '';

//   const date = new Date(time);
//   return date.toLocaleDateString('vi-VN');
// }

// openBaggageSelection(){
//   this.showBaggage = true;
// }


// //MỚI
// goNext() {

//   const bill = {

//     bookingId: this.bookingId,

//     passengerCount: this.passengerCount,

//     flight: this.flight,

//     departureTime: this.flight.departureDateTime,
//     arrivalTime: this.flight.arrivalDateTime,

//     passengers: this.passengers,

//     seats: this.selectedSeats,

//     seatClass: this.seatClass,
//     services: this.services,

//     price: {
//       basePrice: this.basePrice,
//       servicePrice: this.servicePrice,
//       totalPrice: this.totalPrice
//     },

//     createdAt: new Date()
//   };

//   localStorage.setItem('bill', JSON.stringify(bill));

//   this.router.navigate(['/payment'], {
//     state: { bill }
//   });
// }
//   goBack() {
//     this.router.navigate(['/passenger'], {
//       state: {
//         flight: this.flight,
//         seatClass: this.seatClass,
//         totalPrice: this.basePrice,
//         passenger: this.passenger
//       }
//     });
//   }
// }




import { MealSelection } from './meal-selection/meal-selection';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { RouterModule } from '@angular/router';

import { BaggageSelection } from './baggage-selection/baggage-selection';
import { InsuranceSelection } from './insurance-selection/insurance-selection';
import { SeatSelection } from './seat-selection/seat-selection';

@Component({
  selector: 'app-passenger-service',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    BaggageSelection,
    MealSelection,
    InsuranceSelection,
    SeatSelection
  ],
  templateUrl: './passenger-service.html',
  styleUrl: './passenger-service.scss',
})
export class PassengerService implements OnInit {

  // =====================================================
  // MODAL
  // =====================================================

  showBaggage = false;
  showMeal = false;
  showInsurance = false;
  showSeat = false;

  // =====================================================
  // FLIGHT
  // =====================================================

  departFlight: any;
  returnFlight: any;

  departSeatClass = '';
  returnSeatClass = '';

  currentFlightType:
    'DEPART' | 'RETURN' = 'DEPART';

  selectedScheduleId!: number;

  // =====================================================
  // PASSENGER
  // =====================================================

  passengers: any[] = [];

  passengerCount: number = 1;

  bookingId: number = 0;

  // =====================================================
  // SERVICES
  // =====================================================

  services: any[] = [];

  departSeats: any[] = [];

  returnSeats: any[] = [];

  selectedBaggage: any;

  // =====================================================
  // PRICE
  // =====================================================

  basePrice: number = 0;

  servicePrice: number = 0;

  totalPrice: number = 0;

  seatPrice: number = 0;

  baggagePrice: number = 0;

  mealPrice: number = 0;

  insurancePrice: number = 0;

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}

  // =====================================================
  // INIT
  // =====================================================

  ngOnInit() {

    const state = history.state;

    console.log('STATE = ', state);

    this.bookingId =
      state.bookingId;

    this.passengerCount =
      state.passengerCount || 1;

    this.passengers =
      state.passengers || [];

    this.basePrice =
      state.totalPrice || 0;

    this.totalPrice =
      this.basePrice;

    // =================================================
    // ONE WAY
    // =================================================

    if (state.flight) {

      const flight = state.flight;

      this.departFlight = {

        ...flight,

        departureDateTime:
          this.parseDateSafe(
            flight.departureTime,
            flight.startDate
          ),

        arrivalDateTime:
          this.parseDateSafe(
            flight.arrivalTime,
            flight.startDate
          )
      };

      this.departSeatClass =
        state.seatClass;
    }

    // =================================================
    // ROUND TRIP
    // =================================================

    if (state.departFlight) {

      this.departFlight = {

        ...state.departFlight,

        departureDateTime:
          this.parseDateSafe(
            state.departFlight.departureTime,
            state.departFlight.startDate
          ),

        arrivalDateTime:
          this.parseDateSafe(
            state.departFlight.arrivalTime,
            state.departFlight.startDate
          )
      };

      this.departSeatClass =
        state.departPrice?.seatClass;
    }

    if (state.returnFlight) {

      this.returnFlight = {

        ...state.returnFlight,

        departureDateTime:
          this.parseDateSafe(
            state.returnFlight.departureTime,
            state.returnFlight.startDate
          ),

        arrivalDateTime:
          this.parseDateSafe(
            state.returnFlight.arrivalTime,
            state.returnFlight.startDate
          )
      };

      this.returnSeatClass =
        state.returnPrice?.seatClass;
    }

    console.log(
      'DEPART FLIGHT = ',
      this.departFlight
    );

    console.log(
      'RETURN FLIGHT = ',
      this.returnFlight
    );
  }

  // =====================================================
  // DATE
  // =====================================================

  parseDateSafe(
    time: string,
    flightDate?: string
  ): Date | null {

    if (!time) return null;

    if (!flightDate) {

      console.warn(
        'flightDate undefined'
      );

      return null;
    }

    const d = new Date(
      `${flightDate}T${time}:00`
    );

    return isNaN(d.getTime())
      ? null
      : d;
  }

  isValidDate(date: any): boolean {

    return (
      date instanceof Date
      &&
      !isNaN(date.getTime())
    );
  }

  // =====================================================
  // FORMAT
  // =====================================================

  formatTime(time: string): string {

    if (!time) return '';

    const date = new Date(time);

    return date.toLocaleTimeString(
      'vi-VN',
      {
        hour: '2-digit',
        minute: '2-digit'
      }
    );
  }

  formatDate(time: string): string {

    if (!time) return '';

    const date = new Date(time);

    return date.toLocaleDateString(
      'vi-VN'
    );
  }

  // =====================================================
  // OPEN MODAL
  // =====================================================

  openBaggageSelection() {

    this.showBaggage = true;
  }

  openMealSelection() {

    this.showMeal = true;
  }

  openInsuranceSelection() {

    this.showInsurance = true;
  }

  openSeatSelection(
    type: 'DEPART' | 'RETURN'
  ) {

    this.currentFlightType = type;

    if (type === 'DEPART') {

      this.selectedScheduleId =
        this.departFlight?.scheduleId;

    } else {

      this.selectedScheduleId =
        this.returnFlight?.scheduleId;
    }

    console.log(
      'OPEN SEAT:',
      this.selectedScheduleId
    );

    this.showSeat = true;
  }

  // =====================================================
  // SEAT
  // =====================================================

  onSeatSelected(event: any) {

    const seats =
      event.seats || [];

    // xoá service seat cũ
    this.services =
      this.services.filter(
        s =>
          s.type !== 'seat_depart'
          &&
          s.type !== 'seat_return'
      );

    // =============================
    // SAVE SEAT
    // =============================

    if (
      this.currentFlightType ===
      'DEPART'
    ) {

      this.departSeats = seats;

    } else {

      this.returnSeats = seats;
    }

    // reset seat price
    this.seatPrice = 0;

    // =============================
    // DEPART
    // =============================

    this.departSeats.forEach(
      (seat: any, index: number) => {

        this.seatPrice +=
          seat.price || 0;

        this.services.push({

          type: 'seat_depart',

          name:
            `Chiều đi HK${index + 1}: `
            + seat.seatNumber,

          price:
            seat.price || 0
        });

      }
    );

    // =============================
    // RETURN
    // =============================

    this.returnSeats.forEach(
      (seat: any, index: number) => {

        this.seatPrice +=
          seat.price || 0;

        this.services.push({

          type: 'seat_return',

          name:
            `Chiều về HK${index + 1}: `
            + seat.seatNumber,

          price:
            seat.price || 0
        });

      }
    );

    this.updateTotal();

    this.showSeat = false;

    console.log(
      'DEPART SEATS = ',
      this.departSeats
    );

    console.log(
      'RETURN SEATS = ',
      this.returnSeats
    );
  }

  // =====================================================
  // BAGGAGE
  // =====================================================

  addBaggage(b: any) {

    this.baggagePrice =
      b.price || 0;

    this.services =
      this.services.filter(
        s => s.type !== 'baggage'
      );

    this.services.push({

      type: 'baggage',

      name:
        b.name ||
        'Hành lý ký gửi',

      price:
        b.price || 0
    });

    this.updateTotal();

    this.showBaggage = false;
  }

  // =====================================================
  // MEAL
  // =====================================================

  addMeal(m: any) {

    this.mealPrice =
      m.price || 0;

    this.services =
      this.services.filter(
        s => s.type !== 'meal'
      );

    this.services.push({

      type: 'meal',

      name:
        m.name ||
        'Suất ăn',

      price:
        m.price || 0
    });

    this.updateTotal();

    this.showMeal = false;
  }

  // =====================================================
  // INSURANCE
  // =====================================================

  addInsurance(i: any) {

    this.insurancePrice =
      i.price || 0;

    this.services =
      this.services.filter(
        s => s.type !== 'insurance'
      );

    this.services.push({

      type: 'insurance',

      name:
        i.name ||
        'Bảo hiểm',

      price:
        i.price || 0
    });

    this.updateTotal();

    this.showInsurance = false;
  }

  toggleInsurance() {

    this.insurancePrice =
      this.insurancePrice === 0
        ? 44000
        : 0;

    this.updateTotal();
  }

  // =====================================================
  // TOTAL
  // =====================================================

  updateTotal() {

    this.servicePrice =

      this.seatPrice +

      this.baggagePrice +

      this.mealPrice +

      this.insurancePrice;

    this.totalPrice =

      this.basePrice +

      this.servicePrice;
  }

  // =====================================================
  // REMOVE SERVICE
  // =====================================================

  removeService(s: any) {

    this.services =
      this.services.filter(
        x => x !== s
      );

    // =========================
    // REMOVE SEAT DEPART
    // =========================

    if (
      s.type === 'seat_depart'
    ) {

      this.departSeats = [];
    }

    // =========================
    // REMOVE SEAT RETURN
    // =========================

    if (
      s.type === 'seat_return'
    ) {

      this.returnSeats = [];
    }

    // =========================
    // REMOVE BAGGAGE
    // =========================

    if (
      s.type === 'baggage'
    ) {

      this.baggagePrice = 0;
    }

    // =========================
    // REMOVE MEAL
    // =========================

    if (
      s.type === 'meal'
    ) {

      this.mealPrice = 0;
    }

    // =========================
    // REMOVE INSURANCE
    // =========================

    if (
      s.type === 'insurance'
    ) {

      this.insurancePrice = 0;
    }

    // reset seat price
    this.seatPrice = 0;

    this.departSeats.forEach(
      seat => {
        this.seatPrice +=
          seat.price || 0;
      }
    );

    this.returnSeats.forEach(
      seat => {
        this.seatPrice +=
          seat.price || 0;
      }
    );

    this.updateTotal();
  }

  // =====================================================
  // NEXT
  // =====================================================

  goNext() {

    const bill = {

      bookingId:
        this.bookingId,

      passengerCount:
        this.passengerCount,

      // =========================
      // CHUYẾN ĐI
      // =========================

      departFlight:
        this.departFlight,

      departSeatClass:
        this.departSeatClass,

      departSeats:
        this.departSeats,

      // =========================
      // CHUYẾN VỀ
      // =========================

      returnFlight:
        this.returnFlight,

      returnSeatClass:
        this.returnSeatClass,

      returnSeats:
        this.returnSeats,

      // =========================

      passengers:
        this.passengers,

      services:
        this.services,

      price: {

        basePrice:
          this.basePrice,

        servicePrice:
          this.servicePrice,

        totalPrice:
          this.totalPrice
      },

      createdAt:
        new Date()
    };

    console.log(
      'FINAL BILL = ',
      bill
    );

    localStorage.setItem(
      'bill',
      JSON.stringify(bill)
    );

    this.router.navigate(
      ['/payment'],
      {
        state: { bill }
      }
    );
  }

  // =====================================================
  // BACK
  // =====================================================

  goBack() {

    this.router.navigate(
      ['/passenger']
    );
  }
}

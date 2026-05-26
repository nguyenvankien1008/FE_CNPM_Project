import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { CommonModule } from '@angular/common';

import { Router } from '@angular/router';

import { FlightPrice } from './FlightPrice';

const API =
  'http://localhost:8095/api/user/flights/search';

@Component({
  selector: 'app-flight-search',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './flight-search.html',
  styleUrls: ['./flight-search.scss'],
})

export class FlightSearch implements OnInit {

  searchRequest: any = {

    from: '',
    to: '',
    date: '',
    returnDate: '',

    tripType: 'ONE_WAY',

    seatClass: 'ECONOMY',

    adultCount: 1,
    childCount: 0

  };

  // =====================================================
  // STEP
  // =====================================================

  currentStep: 'DEPART' | 'RETURN' =
    'DEPART';

  // =====================================================
  // DATA
  // =====================================================

  departFlights: any[] = [];

  returnFlights: any[] = [];

  // =====================================================
  // SELECTED
  // =====================================================

  selectedDepartFlight: any = null;

  selectedReturnFlight: any = null;

  selectedDepartPrice!: FlightPrice;

  selectedReturnPrice!: FlightPrice;

  totalPrice = 0;

  loadingDepart = false;

  loadingReturn = false;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  // =====================================================
  // INIT
  // =====================================================

  ngOnInit(): void {

    const navigation = history.state;

    console.log('NAVIGATION =', navigation);

    // =========================================
    // HOT DEAL
    // =========================================

    if (navigation?.selectedFlight) {

      const flight = navigation.selectedFlight;

      this.searchRequest = {

        from: flight.fromAirport || '',

        to: flight.toAirport || '',

        date: flight.startDate || '',

        returnDate: '',

        tripType: 'ONE_WAY',

        seatClass: 'ECONOMY',

        adultCount: 1,

        childCount: 0

      };

      const mappedFlight = this.mapFlights([
        flight
      ]);

      this.departFlights = mappedFlight;

      this.cdr.detectChanges();

      return;
    }

    // =========================================
    // SEARCH REQUEST
    // =========================================

    if (navigation?.searchRequest) {

      this.searchRequest =
        navigation.searchRequest;

      console.log(
        'SEARCH REQUEST:',
        this.searchRequest
      );

      this.onSearch();

    }

  }

  // =====================================================
  // SEARCH
  // =====================================================

  onSearch() {

    this.departFlights = [];

    this.returnFlights = [];

    this.selectedDepartFlight = null;

    this.selectedReturnFlight = null;

    this.totalPrice = 0;

    this.currentStep = 'DEPART';

    // =========================================
    // DEPART
    // =========================================

    const departReq = {

      from: this.mapCityToCode(
        this.searchRequest.from
      ),

      to: this.mapCityToCode(
        this.searchRequest.to
      ),

      date: this.searchRequest.date,

      seatClass:
        this.searchRequest.seatClass,

      adultCount:
        this.searchRequest.adultCount,

      childCount:
        this.searchRequest.childCount

    };

    console.log(
      'DEPART REQ:',
      departReq
    );

    this.loadingDepart = true;

    this.http.post<any[]>(
      API,
      departReq
    ).subscribe({

      next: data => {

        console.log(
          'DEPART DATA:',
          data
        );

        this.departFlights =
          this.mapFlights(data || []);

        this.loadingDepart = false;

        this.cdr.detectChanges();

      },

      error: err => {

        console.error(
          'DEPART ERROR:',
          err
        );

        this.loadingDepart = false;

      }

    });

    // =========================================
    // RETURN
    // =========================================

    if (
      this.searchRequest.tripType ===
      'ROUND_TRIP'
    ) {

      const returnReq = {

        from: this.mapCityToCode(
          this.searchRequest.to
        ),

        to: this.mapCityToCode(
          this.searchRequest.from
        ),

        date:
          this.searchRequest.returnDate,

        seatClass:
          this.searchRequest.seatClass,

        adultCount:
          this.searchRequest.adultCount,

        childCount:
          this.searchRequest.childCount

      };

      console.log(
        'RETURN REQ:',
        returnReq
      );

      this.loadingReturn = true;

      this.http.post<any[]>(
        API,
        returnReq
      ).subscribe({

        next: data => {

          console.log(
            'RETURN DATA:',
            data
          );

          this.returnFlights =
            this.mapFlights(data || []);

          this.loadingReturn = false;

          this.cdr.detectChanges();

        },

        error: err => {

          console.error(
            'RETURN ERROR:',
            err
          );

          this.loadingReturn = false;

        }

      });

    }

  }

  // =====================================================
  // MAP FLIGHTS
  // =====================================================

  mapFlights(data: any[]): any[] {

    return (data || []).map(f => {

      const dep =
        this.parseDateTime(
          f.startDate,
          f.departureTime
        );

      let arr =
        this.parseDateTime(
          f.startDate,
          f.arrivalTime
        );

      if (dep && arr && arr < dep) {

        arr.setDate(arr.getDate() + 1);

      }

      return {

        ...f,

        departureDateTime: dep,

        arrivalDateTime: arr,

        flightId:
          f.flightId ??
          f.scheduleId ??
          f.id

      };

    });

  }

  // =====================================================
  // DATETIME
  // =====================================================

  parseDateTime(
    dateStr: string,
    timeStr: string
  ): Date | null {

    if (!dateStr || !timeStr) {

      return null;

    }

    const date = new Date(dateStr);

    const [hour, minute] =
      timeStr.split(':').map(Number);

    date.setHours(hour, minute, 0);

    return date;

  }

  // =====================================================
  // CITY MAP
  // =====================================================

  private mapCityToCode(
    city: string
  ): string {

    if (!city) return city;

    const normalized =
      city.trim().toLowerCase();

    const map:
      Record<string, string> = {

      'hà nội': 'HAN',

      'han': 'HAN',

      'thành phố hồ chí minh':
        'SGN',

      'hồ chí minh': 'SGN',

      'sgn': 'SGN',

      'đà nẵng': 'DAD',

      'dad': 'DAD',

      'phú quốc': 'PQC',

      'pqc': 'PQC',

      'vinh': 'VII',

      'vii': 'VII',

      'hải phòng': 'HPH',

      'hph': 'HPH'

    };

    return map[normalized] ?? city;

  }

  // =====================================================
  // PRICE
  // =====================================================

  getPrice(
    flight: any,
    seatClass:
      | 'ECONOMY'
      | 'BUSINESS'
      | 'FIRST'
  ): FlightPrice | undefined {

    const value =
      flight?.prices?.[seatClass];

    return value != null
      ? {
          seatClass,
          price: Number(value)
        }
      : undefined;

  }

  // =====================================================
  // SELECT
  // =====================================================

  selectFlight(
    flight: any,
    price: FlightPrice,
    type: 'DEPART' | 'RETURN'
  ) {

    if (!price) return;

    if (type === 'DEPART') {

      this.selectedDepartFlight =
        flight;

      this.selectedDepartPrice =
        price;

    } else {

      this.selectedReturnFlight =
        flight;

      this.selectedReturnPrice =
        price;

    }

    this.calculateTotal();

  }

  // =====================================================
  // TOTAL
  // =====================================================

  calculateTotal() {

    let total = 0;

    if (this.selectedDepartPrice) {

      total +=
        this.selectedDepartPrice.price;

    }

    if (this.selectedReturnPrice) {

      total +=
        this.selectedReturnPrice.price;

    }

    this.totalPrice = total;

  }

  // =====================================================
  // RETURN STEP
  // =====================================================

  goToReturnStep() {

    if (!this.selectedDepartFlight) {

      alert(
        'Vui lòng chọn chuyến đi'
      );

      return;

    }

    this.currentStep = 'RETURN';

  }

  // =====================================================
  // PASSENGER
  // =====================================================

  goToPassengerInfo() {

    // =========================================
    // ONE WAY
    // =========================================

    if (
      this.searchRequest.tripType ===
      'ONE_WAY'
    ) {

      if (!this.selectedDepartFlight) {

        alert(
          'Vui lòng chọn chuyến bay'
        );

        return;

      }

      console.log(
        'GO PASSENGER ONE WAY'
      );

      this.router.navigate(
        ['/passenger'],
        {

          state: {

            flight:
              this.selectedDepartFlight,

            seatClass:
              this.selectedDepartPrice
                ?.seatClass,

            totalPrice:
              this.totalPrice,

            passengerCount:
              this.searchRequest
                .adultCount +
              this.searchRequest
                .childCount

          }

        }
      );

      return;

    }

    // =========================================
    // ROUND TRIP
    // =========================================

    if (!this.selectedReturnFlight) {

      alert(
        'Vui lòng chọn chuyến về'
      );

      return;

    }

    console.log(
      'GO PASSENGER ROUND'
    );

    this.router.navigate(
      ['/passenger'],
      {

        state: {

          departFlight:
            this.selectedDepartFlight,

          returnFlight:
            this.selectedReturnFlight,

          departPrice:
            this.selectedDepartPrice,

          returnPrice:
            this.selectedReturnPrice,

          totalPrice:
            this.totalPrice,

          passengerCount:
            this.searchRequest
              .adultCount +
            this.searchRequest
              .childCount

        }

      }
    );

  }

}
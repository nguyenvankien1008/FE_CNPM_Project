import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FlightServiceUser } from './FlightServiceUser';
import { FlightSearchRequest, TripType } from './FlightSearchRequest';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef } from '@angular/core';
import { forkJoin } from 'rxjs';

const API = 'http://localhost:8095/api/user/flights/hot-deals';

@Component({
  selector: 'app-giao-dien-dat-ve',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './giao-dien-dat-ve.html',
  styleUrls: ['./giao-dien-dat-ve.scss'],
})
export class GiaoDienDatVe implements OnInit {

  constructor(
    private router: Router,
    private flightServiceUser: FlightServiceUser,
private http: HttpClient,
private cdr: ChangeDetectorRef
  ) {}



  goToLogin() {
    this.router.navigate(['/login']);
  }

  goToSignin() {
    this.router.navigate(['/signup']);
  }

  // ===================== AIRPORT DATA =====================
  airports = [
    { city: 'Hà Nội', code: 'HAN' },
    { city: 'Thành phố Hồ Chí Minh', code: 'SGN' },
    { city: 'Đà Nẵng', code: 'DAD' },
    { city: 'Hải Phòng', code: 'HPH' },
    { city: 'Huế', code: 'HUI' },
    { city: 'Nha Trang', code: 'CXR' },
    { city: 'Phú Quốc', code: 'PQC' }
  ];

  filteredFrom: any[] = [];
  filteredTo: any[] = [];

  fromCode: string = '';
  toCode: string = '';

  flights: any[] = [];

  // ===================== SEARCH FORM =====================

  searchForm: FlightSearchRequest = {
    from: '',
    to: '',
    date: '',
    returnDate: '',
    tripType: TripType.ONE_WAY,
    seatClass: 'ECONOMY',
    adultCount: 1,
    childCount: 0
  };

  // ===================== SEARCH FROM =====================

  searchFrom() {
    const keyword = this.searchForm.from?.toLowerCase() || '';

    this.filteredFrom = this.airports.filter(a =>
      a.city.toLowerCase().includes(keyword)
    );
  }

  selectFrom(a:any){

  this.searchForm.from = a.code;
  this.filteredFrom = [];

}
  // ===================== SEARCH TO =====================

  searchTo() {
    const keyword = this.searchForm.to?.toLowerCase() || '';

    this.filteredTo = this.airports.filter(a =>
      a.city.toLowerCase().includes(keyword)
    );
  }

  selectTo(a:any){

  this.searchForm.to = a.code;
  this.filteredTo = [];

}

  // ===================== SEARCH FLIGHT =====================
searchFlights() {

  const request = {
    ...this.searchForm,
    from: this.fromCode || this.searchForm.from,
    to: this.toCode || this.searchForm.to
  };

  console.log("Search request:", request);

  this.router.navigate(['/flight-search'], {
    state: {
      searchRequest: request
    }
  });



}

  // ===================== TRIP TYPE =====================


  onTripTypeChange() {
    if (this.searchForm.tripType === 'ONE_WAY') {
      this.searchForm.returnDate = '';
    }
  }

 ngOnInit(): void {
  this.loadHotDeals();
}
hotDeals: any[] = [];


loadHotDeals(): void {
  this.http.get<any[]>(API).subscribe({
    next: (data) => {
      console.log("HOT DEALS:", data);

      if (!data || !Array.isArray(data)) {
        this.hotDeals = [];
        return;
      }

      // ✅ GIỮ NGUYÊN DATA
      this.hotDeals = data;

      this.cdr.detectChanges();
    }
  });
}
getCityName(code: string): string {
  const map: any = {
    HAN: 'Hà Nội',
    SGN: 'TP. Hồ Chí Minh',
    DAD: 'Đà Nẵng',
    PQC: 'Phú Quốc',
 CXR: 'Nha Trang'
  };
  return map[code] || code;
}

// selectDeal(deal: any) {
//   this.searchForm.from = deal.fromAirport;
//   this.searchForm.to = deal.toAirport;
//   this.searchForm.date = deal.startDate;

//   this.searchFlights();
// }
selectDeal(deal: any) {
  this.router.navigate(['/flight-search'], {
    state: {
      selectedFlight: {
        fromAirport: deal.fromAirport,
        toAirport: deal.toAirport,
        startDate: deal.startDate,
        prices: {
          ECONOMY: deal.basePrice,
          BUSINESS: deal.basePrice * 2,
          FIRST: deal.basePrice * 3
        }
      }
    }
  });
}

filteredDeals: any[] = [];

loadDealsByDestination(destinationCode: string) {

  const request = {
    from: '', // có thể để trống hoặc fix HAN
    to: destinationCode,
    date: new Date().toISOString().split('T')[0],
    adultCount: 1,
    childCount: 0
  };

  this.http.post<any[]>(
    'http://localhost:8095/api/user/flights/search',
    request
  ).subscribe({

    next: (data) => {
      console.log("FLIGHTS:", data);

      if (!data || data.length === 0) {
        this.filteredDeals = [];
        return;
      }
      this.cdr.detectChanges();

      // 🔥 lấy giá ECONOMY rẻ nhất
      const sorted = data.sort((a, b) =>
        a.prices.ECONOMY - b.prices.ECONOMY
      );

      this.filteredDeals = sorted.slice(0, 5);
    },

    error: (err) => {
      console.error("API lỗi:", err);
      this.filteredDeals = [];
    }
  });
}

selectDestination(d: any) {
  console.log("CLICK:", d);

  this.router.navigate(['/list-destination'], {
    state: {
      from: d.code
    }
  });
}
loadDealsByFrom(fromCode: string) {
  this.http.get<any[]>(
    `http://localhost:8095/api/user/flights/by-from/${fromCode}`
  ).subscribe({

    next: (data) => {
      console.log("FROM DEALS:", data);

      this.filteredDeals = data || [];
    },

    error: (err) => {
      console.error("API lỗi:", err);
      this.filteredDeals = [];
    }
  });
}


}

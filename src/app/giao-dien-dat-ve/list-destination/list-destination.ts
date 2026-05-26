import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-list-destination',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list-destination.html',
  styleUrl: './list-destination.scss',
})
export class ListDestination implements OnInit {

  flights: any[] = [];
  fromCode: string = '';

  constructor(private http: HttpClient,private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
  const state = history.state;

  this.fromCode = state.from;

  if (this.fromCode) {
    this.destinationInfo = this.destinationsMap.find(
      d => d.code === this.fromCode
    );

    console.log("DESTINATION:", this.destinationInfo);

    this.loadFlights();
  }
}
  loadFlights() {
    this.http.get<any[]>(
      `http://localhost:8095/api/user/flights/by-from/${this.fromCode}`

    ).subscribe({

      next: (data) => {
        console.log("FLIGHTS:", data);
        this.flights = data || [];
      this.cdr.detectChanges();

      },

      error: (err) => {
        console.error("API lỗi:", err);
        this.flights = [];
      }
    });
  }

  getCityName(code: string): string {
    const map: any = {
      HAN: 'Hà Nội',
      SGN: 'TP.HCM',
      DAD: 'Đà Nẵng',
      CXR: 'Nha Trang',
      PQC: 'Phú Quốc'
    };
    return map[code] || code;
  }

destinationInfo: any = {};

destinationsMap = [
  {
    name: 'Đà Nẵng',
    code: 'DAD',
    desc: 'Bãi biển đẹp, cầu Rồng nổi tiếng',
    images: [
      'https://images.unsplash.com/photo-1583417319070-4a69db38a482',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
      'https://images.unsplash.com/photo-1528127269322-539801943592',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470'
    ]
  },

  {
    name: 'Phú Quốc',
    code: 'PQC',
    desc: 'Thiên đường biển đảo Việt Nam',
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21',
      'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee'
    ]
  },

  {
    name: 'Đà Lạt',
    code: 'DLI',
    desc: 'Thành phố sương mù lãng mạn',
    images: [
      'https://images.unsplash.com/photo-1549887534-3ec93abae7a8',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
      'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1'
    ]
  },

  {
    name: 'Nha Trang',
    code: 'CXR',
    desc: 'Biển xanh – cát trắng – nắng vàng',
    images: [
      'https://images.unsplash.com/photo-1490077476659-095159692ab5',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21',
      'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb'
    ]
  }
];
}

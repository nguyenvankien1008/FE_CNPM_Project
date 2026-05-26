import {
  Component,
  OnInit,
  ChangeDetectorRef,
  ChangeDetectionStrategy
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaymentService } from './PaymentService';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './orders.html',
  styleUrls: ['./orders.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Orders implements OnInit {

  payments: any[] = [];
  allPayments: any[] = [];

  selectedPayment: any = null;
  showBill = false;

  searchText = '';
  selectedStatus = '';

  constructor(
    private paymentService: PaymentService,
    private cdr: ChangeDetectorRef
  ) {}

  // ================= INIT =================

  ngOnInit(): void {
    this.loadPayments();
  }

  // ================= LOAD =================

  loadPayments(): void {

    this.paymentService.getAllPayments().subscribe({

      next: (res: any[]) => {

        this.allPayments = res || [];

        // dữ liệu hiển thị ban đầu
        this.payments = [...this.allPayments];

        this.applyFilters();

        this.cdr.markForCheck();
      },

      error: (err) => {
        console.error(err);

        this.allPayments = [];
        this.payments = [];

        this.cdr.markForCheck();
      }
    });
  }

  // ================= FILTER =================

  applyFilters(): void {

  let filtered = [...this.allPayments];

  // SEARCH
  if (this.searchText?.trim()) {

    const keyword = this.searchText
      .trim()
      .toLowerCase();

    filtered = filtered.filter(p =>

      p.orderCode?.toLowerCase()?.includes(keyword) ||

      p.passengerName?.toLowerCase()?.includes(keyword) ||

      p.flightCode?.toLowerCase()?.includes(keyword)
    );
  }

  // STATUS
  if (this.selectedStatus) {

    filtered = filtered.filter(
      p => p.status?.toUpperCase() === this.selectedStatus.toUpperCase()
    );
  }

  this.payments = filtered;

  this.cdr.markForCheck();
}

  // ================= SEARCH =================

  search(): void {
    this.applyFilters();
  }

  // ================= FILTER =================

  filter(): void {
    this.applyFilters();
  }

  // ================= COUNTS =================

  get paidCount(): number {

    return this.allPayments.filter(
      p => p.status === 'PAID'
    ).length;
  }

  get pendingCount(): number {

    return this.allPayments.filter(
      p => p.status === 'PENDING'
    ).length;
  }

  get failedCount(): number {

  return this.allPayments.filter(
    p => p.status?.toUpperCase() === 'CANCELED'
  ).length;
}

  // ================= BILL =================

  openBill(payment: any): void {

    this.selectedPayment = payment;
    this.showBill = true;

    this.cdr.markForCheck();
  }

  closeBill(): void {

    this.showBill = false;
    this.selectedPayment = null;

    this.cdr.markForCheck();
  }

  // ================= FORMAT =================

  formatDate(date: string): string {

    return new Date(date)
      .toLocaleString('vi-VN');
  }

  formatPrice(price: number): string {

    return (price || 0)
      .toLocaleString('vi-VN') + ' đ';
  }
}

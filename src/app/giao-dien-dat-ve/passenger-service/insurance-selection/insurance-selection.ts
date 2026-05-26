import { Component, EventEmitter, Output, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Service } from '../Service';

@Component({
  selector: 'app-insurance-selection',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './insurance-selection.html',
  styleUrl: './insurance-selection.scss',
})
export class InsuranceSelection implements OnInit {

  @Output() closeSidebar = new EventEmitter<void>();
  @Output() selectInsurance = new EventEmitter<any>();

  insurances:any[]=[];
  selected:any;

  constructor(
    private insuranceService:Service,
    private cdr:ChangeDetectorRef
  ){}

  ngOnInit(){
    this.insuranceService.getInsurance().subscribe(data=>{
      this.insurances = data;
      this.cdr.detectChanges();
    });
  }

  close(){
    this.closeSidebar.emit();
  }

  choose(i:any){
    this.selected = i;
  }

  confirm(){
    if(this.selected){
      this.selectInsurance.emit(this.selected);
    }
    this.closeSidebar.emit();
  }

}

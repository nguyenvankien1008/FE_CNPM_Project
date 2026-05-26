import { Component, EventEmitter, Output, OnInit , ChangeDetectorRef  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Service } from '../Service';
@Component({
  selector: 'app-baggage-selection',
standalone: true,
  imports: [CommonModule],
  templateUrl: './baggage-selection.html',
  styleUrl: './baggage-selection.scss',
})
export class BaggageSelection implements OnInit {
  @Output() closeSidebar = new EventEmitter<void>();
@Output() selectBaggage = new EventEmitter<any>();
  baggages:any[]=[];
selected:any;

  constructor(private baggageService:Service, private cdr:ChangeDetectorRef
){}

 ngOnInit(){
  this.baggageService.getBaggages().subscribe(data=>{
    this.baggages = data;
  this.cdr.detectChanges();
  });
}
  close(){
    this.closeSidebar.emit();
  }
 choose(b:any){
    this.selected=b;
  }
confirm(){

    if(this.selected){
      this.selectBaggage.emit(this.selected);
    }

    this.closeSidebar.emit();
  }
}

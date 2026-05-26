import { Component, EventEmitter, Output, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Service } from '../Service';

@Component({
  selector: 'app-meal-selection',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './meal-selection.html',
  styleUrl: './meal-selection.scss',
})
export class MealSelection implements OnInit {

  @Output() closeSidebar = new EventEmitter<void>();
  @Output() selectMeal = new EventEmitter<any>();

  meals:any[]=[];
  selected:any;
showMeal = false;


  constructor(
    private mealService:Service,
    private cdr:ChangeDetectorRef
  ){}

  ngOnInit(){
    this.mealService.getMeals().subscribe(data=>{
      this.meals = data;
      this.cdr.detectChanges();
    });
  }
openMealSelection(){
  this.showMeal = true;
}

  close(){
    this.closeSidebar.emit();
  }

  choose(m:any){
    this.selected = m;
  }

  confirm(){
    if(this.selected){
      this.selectMeal.emit(this.selected);
    }
    this.closeSidebar.emit();
  }

}

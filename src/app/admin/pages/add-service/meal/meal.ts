import { Component,ChangeDetectorRef } from '@angular/core';
import { ServiceOptionService } from '../ServiceOptionService';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-meal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './meal.html',
  styleUrl: './meal.scss',
})
export class Meal {

services:any[] = [];

showAddForm = false;

meal:any = this.emptyMeal();

constructor(private api:ServiceOptionService, private cdr:ChangeDetectorRef){}

ngOnInit(){
  this.load();
  this.cdr.detectChanges();

}

emptyMeal(){
  return{
    id:null,
    name:'',
    description:'',
    price:0,
    weight:null,
    isActive:1,
    serviceId:2
  }
}

load(){
  this.api.getAll().subscribe(res=>{
    this.services = res.filter((s:any)=> s.serviceId==2);
  })
}

openAdd(){
  this.meal = this.emptyMeal();
  this.showAddForm = true;
}

cancel(){
  this.showAddForm=false;
}

save(){

  if(this.meal.id){

    this.api.update(this.meal.id,this.meal).subscribe(()=>{
      alert("Cập nhật thành công");
      this.showAddForm=false;
      this.load();
    })

  }else{

    this.api.create(this.meal).subscribe(()=>{
      alert("Thêm thành công");
      this.showAddForm=false;
      this.load();
    })

  }

}

edit(service:any){

  this.meal = {...service};

  this.showAddForm = true;

}

delete(id:number){

  if(confirm("Bạn có chắc muốn xóa?")){

    this.api.delete(id).subscribe(()=>{
      this.load();
    })

  }

}

toggle(id:number){

  this.api.toggleStatus(id).subscribe(()=>{
    this.load();
  })

}

}


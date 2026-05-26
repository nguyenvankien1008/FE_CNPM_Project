import { Component,ChangeDetectorRef } from '@angular/core';
import { ServiceOptionService } from '../ServiceOptionService';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-insurance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './insurance.html',
  styleUrl: './insurance.scss',
})
export class Insurance {

services:any[]=[];

showAddForm=false;

insurance:any=this.emptyInsurance();

constructor(private api:ServiceOptionService, private cdr:ChangeDetectorRef){}

ngOnInit(){
  this.load();
  this.cdr.detectChanges();

}

emptyInsurance(){
  return{
    id:null,
    name:'',
    description:'',
    price:0,
    weight:null,
    isActive:1,
    serviceId:3
  }
}

load(){
  this.api.getAll().subscribe(res=>{
    this.services=res.filter((s:any)=>s.serviceId==3);
  })
}

openAdd(){
  this.insurance=this.emptyInsurance();
  this.showAddForm=true;
}

cancel(){
  this.showAddForm=false;
}

save(){

  if(this.insurance.id){

    this.api.update(this.insurance.id,this.insurance)
    .subscribe(()=>{
      alert("Cập nhật thành công");
      this.showAddForm=false;
      this.load();
    })

  }else{

    this.api.create(this.insurance)
    .subscribe(()=>{
      alert("Thêm thành công");
      this.showAddForm=false;
      this.load();
    })

  }

}

edit(service:any){

  this.insurance={...service};

  this.showAddForm=true;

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

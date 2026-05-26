import { Component,ChangeDetectorRef } from '@angular/core';
import { ServiceOptionService } from '../ServiceOptionService';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-luggage',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './luggage.html',
  styleUrl: './luggage.scss',
})
export class Luggage {

services:any[] = [];

showForm = false;

data:any = this.emptyData();

constructor(private api:ServiceOptionService, private cdr:ChangeDetectorRef){}

ngOnInit(){
  this.load();
  this.cdr.detectChanges();

}

emptyData(){
  return{
    id:null,
    serviceId:1,
    name:'',
    price:0,
    weight:0,
    isActive:1
  }
}

load(){

  this.api.getAll().subscribe(res=>{

    this.services = res.filter((s:any)=>
        s.serviceId == 1 && s.isActive == 1
    );

  })

}

openAdd(){

  this.data = this.emptyData();

  this.showForm = true;

}

cancel(){
  this.showForm=false;
}

save(){

  if(this.data.id){

    this.api.update(this.data.id,this.data).subscribe(()=>{

      alert("Cập nhật thành công");

      this.showForm=false;

      this.load();

    })

  }
  else{

    this.api.create(this.data).subscribe(()=>{

      alert("Thêm hành lý thành công");

      this.showForm=false;

      this.load();

    })

  }

}

edit(service:any){

  this.data = {...service};

  this.showForm = true;

}

delete(id:number){

  if(confirm("Bạn có chắc muốn xóa?")){

    this.api.delete(id).subscribe({
      next: ()=>{
        this.load();
      },
      error: (err)=>{
        console.error("Delete error:", err);
        alert("Xóa thất bại");
      }
    })

  }

}
toggle(id:number){

  this.api.toggleStatus(id).subscribe(()=>{

    this.load();

  })

}

}

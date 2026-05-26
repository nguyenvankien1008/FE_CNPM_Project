import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ServiceOptionService } from './ServiceOptionService';
import { RouterModule } from '@angular/router';  

@Component({
  selector: 'app-add-service',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './add-service.html',
  styleUrl: './add-service.scss'
})
export class AddService {



  constructor(private api: ServiceOptionService) {}

  data:any = {
    serviceId:1,
    name:"",
    price:0,
    weight:null
  }

  create(){
    this.api.create(this.data).subscribe(()=>{
      alert("Tạo thành công");

      // reset form
      this.data = {
        serviceId:1,
        name:"",
        price:0,
        weight:null
      }
    });

}
}

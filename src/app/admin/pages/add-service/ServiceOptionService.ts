import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ServiceOptionService {

  private API = "http://localhost:8095/api/admin/services";

  constructor(private http: HttpClient) {}

  getAll(){
    return this.http.get<any[]>(this.API);
  }

  getById(id:number){
    return this.http.get<any>(`${this.API}/${id}`);
  }

  create(data:any){
    return this.http.post(this.API, data);
  }

add(data:any){
  return this.http.post(this.API, data);
}

  update(id:number,data:any){
    return this.http.put(`${this.API}/${id}`, data);
  }

 delete(id:number){
  return this.http.delete(`${this.API}/${id}`);
}

  toggleStatus(id:number){
    return this.http.patch(`${this.API}/${id}/toggle-status`,{});
  }

}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  
  constructor(private httpClient:HttpClient){}

  post(url:string, data:any ={}, response:any ={observe : 'response'}): Observable<any>{
    return this.httpClient.post(url, data, response)
  }

  get(url:string, data:any ={}): Observable<any>{
    return this.httpClient.get(url, data)
  }


}

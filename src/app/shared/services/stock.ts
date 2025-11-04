import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Stock {
  baseUrl = 'http://localhost:8080'; 

  constructor(private http: HttpClient) {}

  postStock(stock: Stock): Observable<any> {
    return this.http.post(`${this.baseUrl}/api/admin/stock`, stock);
  }

  
}

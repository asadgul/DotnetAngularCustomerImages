import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

 private apiUrl = 'https://localhost:7128/api/customers';

  constructor(private http: HttpClient) {}

  uploadImages(customerId: number, images: string[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/${customerId}/images`, images);
  }

  getImages(customerId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${customerId}/images`);
  }

  deleteImage(imageId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/images/${imageId}`);
  }
}

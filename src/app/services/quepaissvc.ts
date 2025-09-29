import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Quepaissvc 
{ 
  private apiUrl = 'https://restcountries.com/v3.1/all?fields=name,flags';

  constructor(private http: HttpClient) {}

  getCountries(): Observable<any[]> 
  {
    return this.http.get<any[]>(this.apiUrl);
  }
}

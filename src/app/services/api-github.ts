import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiGithub {
  http = inject(HttpClient); 
  apiUrl = 'https://api.github.com/users/Nahupazoss';
  
  usuarioActual: any;

  getUserInfo() {
    return this.http.get(this.apiUrl);
  }
}

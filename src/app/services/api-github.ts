import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, Subscription } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiGithub 
{
  hhtp = inject(HttpClient);
  apiUrl = 'https://api.github.com/users/Nahupazoss';
  
  usuarioActual : any;

 getUserInfo()
 {
    return this.hhtp.get(this.apiUrl);
 }
  
}

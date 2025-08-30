import { Component, inject, OnInit, signal } from '@angular/core';
import { ApiGithub } from '../../services/api-github';

@Component({
  selector: 'app-quiensoy',
  imports: [],
  templateUrl: './quiensoy.html',
  styleUrl: './quiensoy.css'
})
export class Quiensoy{

  apiServiceGit = inject(ApiGithub);
  userData = signal<any>('');

  ngOnInit(): void
  {
    const sub = this.apiServiceGit.getUserInfo().subscribe((data) => 
    {
      this.userData.set(data);
      sub.unsubscribe();
    })
  }

 

}

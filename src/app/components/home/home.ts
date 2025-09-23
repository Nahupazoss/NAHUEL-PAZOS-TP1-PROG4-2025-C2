import { Component, inject, OnInit } from '@angular/core';
import { Chat } from '../chat/chat';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-home',
  imports: [FormsModule,Chat,RouterOutlet],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit
{
  protected authService = inject(Auth);
  protected user : any = '';


  ngOnInit(): void 
  {
    this.user = this.authService.usuarioActual();
    console.log(this.user?.email); 
  }

}

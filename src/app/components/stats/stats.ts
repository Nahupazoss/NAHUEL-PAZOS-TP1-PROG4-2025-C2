import { Component, inject, OnInit } from '@angular/core';
import { Auth } from '../../services/auth';
import { Chat } from "../chat/chat";

@Component({
  selector: 'app-stats',
  imports: [Chat],
  templateUrl: './stats.html',
  styleUrl: './stats.css'
})
export class Stats implements OnInit
{
  private auth = inject(Auth);

  scores: any = null;

  async ngOnInit() 
  {
    this.scores = await this.auth.obtenerScores();
  }


}

import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Mayormenor } from '../../services/mayormenor';

import { Chat } from '../chat/chat';
import { RouterOutlet } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-mayor-menor',
  imports: [CommonModule, FormsModule, RouterOutlet,Chat],
  templateUrl: './mayor-menor.html',
  styleUrl: './mayor-menor.css'
})
export class MayorMenor 
{
   private auth = inject(Auth);
  protected apiService = inject(Mayormenor);
  protected cd = inject(ChangeDetectorRef);
  deckId: string = "";
  currentCard: any;
  resultMessage: string = "";
  score: number = 0; 
  lives: number = 3; 
  winStreak: number = 0; 
  result: boolean = false;
  gameStarted: boolean = false;

  ngOnInit(): void 
  {
    this.cd.detectChanges();
  }

  iniciarJuego() 
  {
    this.gameStarted = true;  
    this.startGame();  
    this.cd.detectChanges();      
  }


  startGame() 
  {
    this.result = false;    
    this.lives = 3;

    
    this.apiService.getNewDeck().subscribe(data => 
    {
      this.deckId = data.deck_id;
      this.drawCard();
      this.cd.detectChanges();
    });

  }

  drawCard() 
  {
    this.apiService.drawCard(this.deckId).subscribe(data => 
    {
      this.currentCard = data.cards[0];
      this.cd.detectChanges();
    });
  }

  guessHigher() 
  {
    this.apiService.drawCard(this.deckId).subscribe(data => 
    {
      const nextCard = data.cards[0];
      if (nextCard.value > this.currentCard.value) 
      {
        this.resultMessage = '¡Correcto!';
        this.score++;
        this.winStreak++;

        if (this.winStreak >= 4) 
        {
          this.result = true;
          this.resultMessage = '¡Felicidades! ¡Ganaste!';
          this.auth.actualizarScore("score_mayormenor", 10);
        }

      } 
      else 
      {
        this.resultMessage = '¡Incorrecto!';
        this.lives--;
        this.winStreak = 0;
        if (this.lives === 0) 
        {
          this.result = true;
          this.resultMessage = '¡Perdiste! Inténtalo de nuevo.';
        }
      }

      this.currentCard = nextCard;
    });

  }

  guessLower() 
  {
    this.apiService.drawCard(this.deckId).subscribe(data => 
    {
      const nextCard = data.cards[0];
      if (nextCard.value < this.currentCard.value) 
      {
        this.resultMessage = '¡Correcto!';
        this.score++;
        this.winStreak++;

        if (this.winStreak >= 5) 
        {
          this.result = true;
          this.resultMessage = '¡Felicidades! ¡Ganaste!';
        }

      } 
      else
      {
        this.resultMessage = '¡Incorrecto!';
        this.lives--;
        this.winStreak = 0;

        if (this.lives === 0) 
        {
          this.result = true;
          this.resultMessage = '¡Perdiste! Inténtalo de nuevo.';
        }

      }
      this.currentCard = nextCard;
    });
  }

  newGame() 
  {
    this.startGame();
  }

}

import { Component, inject } from '@angular/core';
import { Chat } from '../chat/chat';
import { Router, RouterOutlet } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-ahorcado',
  imports: [RouterOutlet,Chat],
  templateUrl: './ahorcado.html',
  styleUrl: './ahorcado.css'
})
export class Ahorcado 
{
    words: string[] = ['ANGULAR', 'REACT', 'AMIGOS', 'CAMPERA', 'TYPESCRIPT',"PELOTA","ELEFANTE","ESTERNOCLEIDOMASTOIDEO","LOBO"
  ,"COLECTIVO","COMPUTADORA","ARQUITECTURA","CAFE","CELULAR","PERRO","VENTANA","REMERA","ZAPATILLAS","ESCRITORIO"]; 
  wordToGuess: string[] = this.getRandomWord(); 
  guessedLetters: string[] = [];
  alphabet: string[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  maxAttempts: number = 7;
  attemptsLeft: number = this.maxAttempts;
  gameOver: boolean = false;
  gameResult: string = '';
  currentImageIndex: number = 0; 
  protected authService = inject(Auth);

  async guess(letter: string) 
  {
    if (!this.guessedLetters.includes(letter)) 
    {
      this.guessedLetters.push(letter);
      if (!this.wordToGuess.includes(letter)) 
      {
        this.attemptsLeft--;
        this.currentImageIndex++;
      }
    }
    const gano = this.wordToGuess.every(letter => this.guessedLetters.includes(letter));
    const perdio = this.attemptsLeft === 0;

    if (perdio || gano) 
    {
      this.gameOver = true;
      if (perdio) 
      {
        this.gameResult = '¡Perdiste! La palabra era: ' + this.wordToGuess.join('');
      } 
      else 
      {
        this.gameResult = '¡Ganaste!';
        const user = this.authService.usuarioActual.name; 
        const nuevoScore = await this.authService.actualizarScore("score_ahorcado", 10);
      }
    }
  }

  getImageUrl(): string 
  {
    return `../../../assets/ahorcado/${this.currentImageIndex}.jpg`; 
  }

  getRandomWord(): string[] 
  {
    const randomIndex = Math.floor(Math.random() * this.words.length);
    return this.words[randomIndex].split('');
  }

  generateNewWord(): void 
  {
    this.wordToGuess = this.getRandomWord();
    this.guessedLetters = [];
    this.attemptsLeft = this.maxAttempts;
    this.gameOver = false;
    this.gameResult = '';
    this.currentImageIndex = 0;
  }



}

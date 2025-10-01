import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Chat } from "../chat/chat";
import { Auth } from '../../services/auth';


enum CellStatus {
  Hidden,
  Revealed,
  Flagged
}


@Component({
  selector: 'app-buscaminas',
  imports: [CommonModule, FormsModule, Chat],
  templateUrl: './buscaminas.html',
  styleUrl: './buscaminas.css'
})
export class Buscaminas 
{
  rows: number = 8;
  cols: number = 8;
  bombCount: number = 5;
  cells: any[][] = [];
  score: number = 0;
  gameOver: boolean = false;
  win: boolean = false;
  private auth = inject(Auth);

  CellStatus = CellStatus;  

  constructor() 
  {
    this.initGame();
  }

  initGame() 
  {
    this.cells = [];
    for (let i = 0; i < this.rows; i++) 
    {
      this.cells[i] = [];
      for (let j = 0; j < this.cols; j++)
      {
        this.cells[i][j] = { bomb: false, revealed: false, status: CellStatus.Hidden };
      }
    }

    let bombsPlaced = 0;

    while (bombsPlaced < this.bombCount) 
    {
      const row = Math.floor(Math.random() * this.rows);
      const col = Math.floor(Math.random() * this.cols);
      if (!this.cells[row][col].bomb)
      {
        this.cells[row][col].bomb = true;
        bombsPlaced++;
      }
    }
  }

  cellClicked(row: number, col: number) 
  {
    if (this.gameOver || this.win || this.cells[row][col].revealed || this.cells[row][col].status === CellStatus.Flagged) return;

    if (this.cells[row][col].bomb) 
    {
      this.gameOver = true;
      this.cells[row][col].revealed = true;
      this.score = 0;
    } 
    else 
    {
      this.revealCell(row, col);
      if (this.checkWin()) 
      {
        this.win = true;
        this.auth.actualizarScore("score_buscaminas", 10)
        
      }
    }
  }

  flagCell(row: number, col: number, event: Event) 
  {
    event.preventDefault();
    if (this.gameOver || this.cells[row][col].revealed) return;

    if (this.cells[row][col].status === CellStatus.Hidden) 
    {
      this.cells[row][col].status = CellStatus.Flagged;
    } 
    else if (this.cells[row][col].status === CellStatus.Flagged) 
    {
      this.cells[row][col].status = CellStatus.Hidden;
    }
  }

  revealCell(row: number, col: number) {
    if (this.cells[row][col].revealed) return;

    this.cells[row][col].revealed = true;
    this.score++;

    if (this.calculateAdjacentBombs(row, col) === 0) 
    {
      for (let i = Math.max(0, row - 1); i <= Math.min(row + 1, this.rows - 1); i++) 
      {
        for (let j = Math.max(0, col - 1); j <= Math.min(col + 1, this.cols - 1); j++) 
        {
          if (!this.cells[i][j].revealed) 
          {
            this.revealCell(i, j);
          }
        }
      }
    }
  }

  checkWin(): boolean 
  {
    return this.score === (this.rows * this.cols - this.bombCount);
  }

  calculateAdjacentBombs(row: number, col: number): number 
  {
    let count = 0;
    for (let i = Math.max(0, row - 1); i <= Math.min(row + 1, this.rows - 1); i++) 
    {
      for (let j = Math.max(0, col - 1); j <= Math.min(col + 1, this.cols - 1); j++) 
      {
        if (this.cells[i][j].bomb) 
        {
          count++;
        }
      }
    }
    return count;
  }

  resetGame() 
  {
    this.newGame();
  }

  newGame() 
  {
    this.initGame();
    this.score = 0;
    this.gameOver = false;
    this.win = false;
  }
}

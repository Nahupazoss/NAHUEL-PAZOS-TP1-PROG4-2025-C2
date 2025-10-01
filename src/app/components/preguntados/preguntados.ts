import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Preguntadossvc } from '../../services/preguntadossvc';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Chat } from "../chat/chat";
import { Traductor } from '../../services/traductor';
import { Auth } from '../../services/auth';


@Component({
  selector: 'app-preguntados',
  imports: [ CommonModule, Chat],
  templateUrl: './preguntados.html',
  styleUrl: './preguntados.css'
})
export class Preguntados 
{
  questions: any[] = [];
  currentQuestionIndex: number = 0;
  isAnswered: boolean = false;
  selectedAnswer: string | null = null;
  lives: number = 3;
  correctAnswers: number = 0;
  gameStatus: 'playing' | 'won' | 'lost' = 'playing';
  allAnswers: string[][] = [];
  protected traductorsvc = inject(Traductor);
  private auth = inject(Auth);
  private cd = inject(ChangeDetectorRef);
  

  constructor(private preguntadosService: Preguntadossvc ,) 
  {

  }

  ngOnInit(): void 
  {
    this.loadQuestions();
    this.cd.detectChanges();
  }

 async loadQuestions(): Promise<void> 
 {
    this.preguntadosService.getQuestions().subscribe(
      async data => {
        this.questions = [];
        this.allAnswers = [];

        for (const q of data.results) 
        {
          const questionText = await this.traductorsvc.traducir(q.question);

          const correctAnswer = await this.traductorsvc.traducir(q.correct_answer);
          const incorrectAnswers: string[] = [];

          for (const inc of q.incorrect_answers) 
          {
            incorrectAnswers.push(await this.traductorsvc.traducir(inc));
          }

          const translatedQ = 
          {
            ...q,
            question: questionText,
            correct_answer: correctAnswer,
            incorrect_answers: incorrectAnswers
          };

          this.questions.push(translatedQ);
          this.allAnswers.push(this.getAllAnswers(translatedQ));
        }
      },
      error => 
      {
        console.error('Error fetching trivia questions', error);
      }
    );
  }

  getAllAnswers(question: any): string[] 
  {
    const answers = [...question.incorrect_answers];
    const randomIndex = Math.floor(Math.random() * (answers.length + 1));
    answers.splice(randomIndex, 0, question.correct_answer);

    return answers;
  }

  selectAnswer(answer: string): void 
  {
    if (this.isAnswered) return;

    this.isAnswered = true;
    this.selectedAnswer = answer;

    if (answer === this.questions[this.currentQuestionIndex].correct_answer) {
      this.correctAnswers++;
      if (this.correctAnswers >= 1) 
      {
        this.gameStatus = 'won';
        this.auth.actualizarScore("score_preguntados", 10);
      }

    } 
    else
    {
      this.lives--;

      if (this.lives <= 0) 
      {
        this.gameStatus = 'lost';
      }
    }
  }

  nextQuestion(): void 
  {
    if (this.currentQuestionIndex < this.questions.length - 1) 
    {
      this.currentQuestionIndex++;
      this.isAnswered = false;
      this.selectedAnswer = null;
    }
  }

  restartGame(): void 
  {
    this.currentQuestionIndex = 0;
    this.isAnswered = false;
    this.selectedAnswer = null;
    this.lives = 3;
    this.correctAnswers = 0;
    this.gameStatus = 'playing';
    this.allAnswers = [];
    this.loadQuestions();
  }

}

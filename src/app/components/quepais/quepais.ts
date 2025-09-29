import { ChangeDetectorRef, Component } from '@angular/core';
import { Quepaissvc } from '../../services/quepaissvc';
import { CommonModule } from '@angular/common';
import { Chat } from "../chat/chat";
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-quepais',
  imports: [CommonModule, Chat,FormsModule],
  templateUrl: './quepais.html',
  styleUrl: './quepais.css'
})
export class Quepais 
{
  currentCountry: any = null;  
  options: any[] = [];
  isAnswered: boolean = false;
  score: number = 0;
  selectedOption: string | null = null;
  countries: any[] = [];

  constructor(private countryService: Quepaissvc,private cd: ChangeDetectorRef) {}

 ngOnInit(): void 
 {
    this.countryService.getCountries().subscribe(data => 
    {
      this.countries = data.filter(c => c.flags && c.name && c.name.common);
    
    if (this.countries.length > 0) 
    {
      this.newRound(); 
      this.cd.detectChanges();
    }
  });
  }

  newRound(): void 
  {
    this.isAnswered = false;
    this.selectedOption = null;

    const randomIndex = Math.floor(Math.random() * this.countries.length);
    this.currentCountry = this.countries[randomIndex];

    const optionsSet = new Set<any>();
    optionsSet.add(this.currentCountry);

    while (optionsSet.size < 4) 
    {
      const idx = Math.floor(Math.random() * this.countries.length);
      optionsSet.add(this.countries[idx]);
    }

    this.options = Array.from(optionsSet).sort(() => Math.random() - 0.5);
  }

  selectAnswer(option: any): void 
  {
    if (this.isAnswered) return;

    this.selectedOption = option.name.common;
    this.isAnswered = true;

    if (option.name.common === this.currentCountry.name.common) 
    {
      this.score++;
      if (this.score >= 5) 
      {
        setTimeout(() => 
        {
        this.restartGame();
        }, 100);
      }
    }
  }

  restartGame(): void 
  {
    this.score = 0;
    this.isAnswered = false;
    this.selectedOption = null;
    this.options = [];
    this.currentCountry = null;

    if(this.countries.length > 0) 
    {
      this.newRound(); 
    }
}


}

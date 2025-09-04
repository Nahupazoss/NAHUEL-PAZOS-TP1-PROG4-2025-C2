import { Component, inject } from '@angular/core';
import { Auth } from '../../services/auth';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login 
{
  protected authService = inject(Auth);
  protected router = inject(Router);

  formLoginGroup = new FormGroup({
    correo : new FormControl('',[Validators.required,Validators.email,Validators.minLength(3)]),
    password : new FormControl('',[Validators.required,Validators.minLength(6)]),
  });

  iniciarSesion()
  {
    const { correo, password } = this.formLoginGroup.value;

    if(correo && password)
    {
      this.authService.iniciarSesion(correo,password);

      this.router.navigate(['/home']);
      console.log(correo , password);
    }
    else
    {
      console.log('error');
    }
   
  }

  onSubmit() 
  {
    if (this.formLoginGroup.valid) 
    {
      console.log(this.formLoginGroup.value);
      this.formLoginGroup.reset();
    } 
    else 
    {
      console.log("Formulario inválido");
    }
  }
}

import { Component, inject } from '@angular/core';
import { Auth } from '../../services/auth';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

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
  protected toastScv = inject(ToastrService);

  formLoginGroup = new FormGroup({
    correo : new FormControl('',[Validators.required,Validators.email,Validators.minLength(3)]),
    password : new FormControl('',[Validators.required,Validators.minLength(6)]),
  });

  async iniciarSesion()
  {
    const { correo, password } = this.formLoginGroup.value;

    if (correo && password) 
    {
      const { data, error } = await this.authService.iniciarSesion(correo, password);

      if (error) 
      {
        this.toastScv.error('Login incorrecto!')
        console.error("Error en login:", error.message);
        return;
      }

      this.toastScv.success('Bienvenid@!',correo);
      this.formLoginGroup.reset();  
      this.router.navigate(['/home']);
    } 
    else 
    {
      console.log('Formulario incompleto');
    }
  }

  async loginRapido1()
  {
    const { data, error } = await this.authService.iniciarSesion('luz@gmail.com', '123123');

    this.toastScv.success('Bienvenid@!','luz@gmail.com');
    this.formLoginGroup.reset();  
    this.router.navigate(['/home']);

  }
  async loginRapido2()
  {
    const { data, error } = await this.authService.iniciarSesion('nahuel@gmail.com', '123123');

    this.toastScv.success('Bienvenid@!','nahuel@gmail.com');
    this.formLoginGroup.reset();  
    this.router.navigate(['/home']);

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

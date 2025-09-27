import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register 
{
  protected authService = inject(Auth);
  protected router = inject(Router);
  protected toast = inject(ToastrService)

  formRegisterGroup = new FormGroup({
    correo : new FormControl('',[Validators.required,Validators.email,Validators.minLength(3)]),
    nombre : new FormControl('',[Validators.required,Validators.minLength(3),Validators.maxLength(10)]),
    apellido : new FormControl('',[Validators.required,Validators.minLength(3),Validators.maxLength(10)]),
    edad : new FormControl('',[Validators.required,Validators.minLength(2),Validators.maxLength(3)]),
    password : new FormControl('',[Validators.required,Validators.minLength(6)]),
    passwordrepet : new FormControl('',[Validators.required,Validators.minLength(6),this.validarPassword]),
  });

  onSubmit() 
  {
    if (this.formRegisterGroup.valid) 
    {
      console.log(this.formRegisterGroup.value);
      this.formRegisterGroup.reset();
      this.toast.success("Bienvenid@");
    } 
    else 
    {
      console.log("Formulario inválido");
      this.toast.error("Formulario inválido");
    }
  }

  validarPassword(control : AbstractControl) : ValidationErrors | null
  {
    const error = {iguales : false};

    if(!control.value)
    {
      return error;
    }
    
    const pass = control.parent?.get('password')?.value;

    if(control.value === pass)
    {
      return null;
    }
    else
    {
      return error;
    }
  }

  ngOnInit() {

    this.formRegisterGroup.statusChanges.subscribe((formControlStatus) => {
      console.log(formControlStatus);
    });
  }

  async crearCuenta() 
  {
    if (!this.formRegisterGroup.valid) 
    {
      this.toast.error('Formulario inválido');
      return;
    }

    const { correo, nombre, apellido, edad, password } = this.formRegisterGroup.value;

    const { data, error } = await this.authService.crearCuenta(
      correo!,
      nombre!,
      apellido!,
      Number(edad!),
      password!,
      0,
      0,
      0,
      0,
      
    );

    if (error) 
    {
      console.error("Error en registro:", error.message);
      this.toast.error("Error en registro");
      return;
    }

    console.log("Registro OK");
    this.toast.success("Bienvenid@");
    
    this.formRegisterGroup.reset(); 
    this.router.navigate(['/home']); 
  }
  


  
}


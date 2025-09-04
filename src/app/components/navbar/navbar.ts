import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar 
{

  logonavbar = '../../../assets/imagenes/logovanbar.png'
  protected authService = inject(Auth);

  cerrarSesion() 
  {
    console.log('aaa');
    console.log(this.authService.usuarioActual()?.email);
    this.authService.logout();
  }


}

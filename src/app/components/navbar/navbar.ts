import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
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
  protected router = inject(Router)

  cerrarSesion() 
  {
    console.log(this.authService.usuarioActual()?.email);
    this.authService.logout();
    console.log("Logout OK");
    this.router.navigate(['/bienvenida']);
    
  }


}

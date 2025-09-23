import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';
import { Toast } from 'ngx-toastr';

export const noEstaLogueadoGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  const usuario = auth.usuarioActual(); 

  if (usuario) {
    // Si hay usuario logueado → redirigir al home
    return router.parseUrl('/home');
  }
  else
  {
    return true;
  }

  // Si no está logueado → puede entrar al login
                       
};
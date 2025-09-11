import { Component, inject, OnInit, signal } from '@angular/core';
import { Realtime } from '../../services/realtime';
import Mensaje from '../../interfaces/mensaje';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-chat',
  imports: [FormsModule,CommonModule],
  templateUrl: './chat.html',
  styleUrl: './chat.css'
})
export class Chat implements OnInit 
{
  protected authService = inject(Auth);
  minimizado = false;
  realtime = inject(Realtime);
  mensajes = signal<Mensaje[]>([]);


   ngOnInit(): void 
   {
    this.realtime.traerTodosFijo().then((array) => 
    {
      this.mensajes.set(array);
    });

    this.realtime.canal
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'chat',
        },
        (payload) => 
        {
          this.mensajes.update((valorAnterior) => 
          {
            valorAnterior.push(payload.new as Mensaje);
            return valorAnterior.slice();
          });
        }
      )
      .subscribe();
  }

  msj = '';

  enviarMensaje() 
  {
    const usuarioNombre = this.authService.usuarioActual()?.email ;

    if(usuarioNombre)
    {
      this.realtime.crear(this.msj, usuarioNombre);
    }
    this.msj = ''; 
  }

    toggleChat() 
  {
    this.minimizado = !this.minimizado;
  }



}

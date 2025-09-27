import { Component, inject, OnInit, ViewChild, ElementRef, AfterViewChecked, signal } from '@angular/core';
import { Realtime } from '../../services/realtime';
import Mensaje from '../../interfaces/mensaje';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth } from '../../services/auth';
import { FechaPipe } from '../../pipes/fecha-pipe';

@Component({
  selector: 'app-chat',
  imports: [FormsModule, CommonModule, FechaPipe],
  templateUrl: './chat.html',
  styleUrl: './chat.css'
})
export class Chat implements OnInit, AfterViewChecked {
  protected authService = inject(Auth);
  minimizado = false;
  realtime = inject(Realtime);
  mensajes = signal<Mensaje[]>([]);

  @ViewChild('chatBox') chatBox!: ElementRef<HTMLDivElement>;

  msj = '';

  ngOnInit(): void 
  {
    this.realtime.traerTodosFijo().then((array) => 
    {
      this.mensajes.set(array);
      this.scrollToBottom();
    });

    this.realtime.canal
      .on('postgres_changes', { event: '*', schema: 'public', table: 'chat' }, (payload) => 
      {
        this.mensajes.update((valorAnterior) => 
        {
          valorAnterior.push(payload.new as Mensaje);
          return valorAnterior.slice();
        });
        this.scrollToBottom();
      })
      .subscribe();
  }

  ngAfterViewChecked() 
  {
    this.scrollToBottom();
  }

  enviarMensaje() 
  {
    const usuarioNombre = this.authService.usuarioActual()?.email;
    if (usuarioNombre && this.msj.trim() !== '') 
    {
      this.realtime.crear(this.msj, usuarioNombre);
    }
    this.msj = '';
  }

  toggleChat() 
  {
    this.minimizado = !this.minimizado;
    if (!this.minimizado) 
    {
      setTimeout(() => this.scrollToBottom(), 0);
    }
  }

  private scrollToBottom(): void 
  {
    try 
    {
      if (this.chatBox) 
      {
        this.chatBox.nativeElement.scrollTop = this.chatBox.nativeElement.scrollHeight;
      }
    } 
    catch (err) 
    {
      console.error('Error scrolleando al final:', err);
    }
  }
}

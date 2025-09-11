import { inject, Injectable } from '@angular/core';
import { Auth } from './auth';
import Mensaje from '../interfaces/mensaje';


@Injectable({
  providedIn: 'root'
})
export class Realtime 
{
  private sup = inject(Auth);

  public canal = this.sup.supabase.channel('table-db-changes');

  async traerTodosFijo(): Promise<Mensaje[]> 
  {
    const { data, error } = await this.sup.supabase.from('chat').select('*');

    if (error) 
    {
      return [];
    }

    return data as Mensaje[];
  }

  async crear(mensaje: string, usuario: string): Promise<void> 
  {
    await this.sup.supabase.from('chat').insert({ mensaje: mensaje, usuario: usuario });
  }

}

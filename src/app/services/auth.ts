import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class Auth 
{
    private url = "https://clzhfdisnituarncxyzx.supabase.co";
    private key = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNsemhmZGlzbml0dWFybmN4eXp4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY5MzU5MTEsImV4cCI6MjA3MjUxMTkxMX0.HKivKBaDQ5izOwnWKloLOYeo-06KLZeobIENnEera9U';
    
    supabase : SupabaseClient<any, "public", "public", any, any>;
    toastScv = inject(ToastrService);
    public usuarioActual: WritableSignal<User | null> = signal<User | null>(null);


  constructor()
  { 
    this.supabase  = createClient(this.url,this.key);

    this.supabase.auth.onAuthStateChange((event , session)=> 
    {
      console.log(event);
      console.log(session);
      this.usuarioActual.set(session !== null ? session.user : null);
    });

  }

  async crearCuenta(correo : string, name : string, apellido : string, edad : number, password : string , score_ahorcado : number, score_preguntados : number , score_mayormenor : number ,score_buscaminas : number)
  {
    const respuesta = await this.supabase.auth.signUp({
      email : correo,
      password : password,
      options : 
      {
        data :
        {
          name : name,
          apellido : apellido,
          edad : edad,
          score_ahorcado : score_ahorcado,
          score_preguntados : score_preguntados,
          score_mayormenor : score_mayormenor,
          score_buscaminas : score_buscaminas,
        },
      },
    })

    if(respuesta.error)
    {
      this.toastScv.error('¡Error!');
      console.error(respuesta.error);
      return { data: null, error: respuesta.error };
    }
    else
    {
      this.toastScv.success('¡Registro correcto!')
      return { data: respuesta.data, error: null };
    }
  }

  async iniciarSesion(correo : string,password : string)
  { 
    return await this.supabase.auth.signInWithPassword({
      email: correo,
      password: password,
    });
  }

  logout()
  {   
    this.supabase.auth.signOut();
  }

  async obtenerScores() 
  {
    const { data: { user }, error } = await this.supabase.auth.getUser();

    if (error) 
    {
      console.error("Error obteniendo usuario:", error.message);
      return null;
    }

    if (user) 
    {
      return {
        score_ahorcado: user.user_metadata?.['score_ahorcado'] ?? 20,
        score_preguntados: user.user_metadata?.['score_preguntados'] ?? 0,
        score_mayormenor: user.user_metadata?.['score_mayormenor'] ?? 0,
        score_buscaminas: user.user_metadata?.['score_buscaminas'] ?? 0,
      };
    }

    return null;
  }

  async actualizarScore(juego: string, puntos: number) 
  {
    const { data: { user }, error } = await this.supabase.auth.getUser();

    if (error || !user) 
    {
      console.error("Error obteniendo usuario:", error?.message);
      return null;
    }

    const puntajeActual = user.user_metadata?.[juego] ?? 0;

    const nuevoScore = puntajeActual + puntos;

    const { error: updateError } = await this.supabase.auth.updateUser({
      data: 
      {
        [juego]: nuevoScore
      }
    });

    if (updateError) 
    {
      console.error("Error actualizando score:", updateError.message);
      return null;
    }

    return nuevoScore;
  } 

  


}

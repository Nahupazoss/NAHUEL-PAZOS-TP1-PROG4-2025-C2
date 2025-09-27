import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fecha'
})
export class FechaPipe implements PipeTransform {

   transform(value: string): string {
    let ahora = Date.now();
    let antes = Date.parse(value);

    let milisegundos = ahora - antes;

    let segundos: number = Math.floor(milisegundos / 1000);
    let minutos: number = Math.floor(segundos / 60);
    let horas: number = Math.floor(minutos / 60);
    let dias: number = Math.floor(horas / 24);

    segundos = segundos % 60;
    minutos = minutos % 60;
    horas = horas % 24;

    let mensaje = 'hace: ';

    if (dias > 0) {
      mensaje += dias + (dias === 1 ? ' día ' : ' días ');
    } else {
      mensaje = 'Hoy ' + mensaje;
    }

    if (horas < 10) horas = Number('0' + horas);
    if (minutos < 10) minutos = Number('0' + minutos);
    if (segundos < 10) segundos = Number('0' + segundos);

    mensaje += `${horas}:${minutos}:${segundos}`;

    return mensaje;
  }
}

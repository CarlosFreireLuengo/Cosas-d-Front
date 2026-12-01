import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'trainStatus',
  standalone: true,
})
export class TrainStatusPipe implements PipeTransform {
  transform(departure: Date | string): 'On Time' | 'Departed' {
    const departureTime = new Date(departure).getTime();
    // Para replicar exactamente la captura del enunciado:
    // const now = new Date('2025-01-14T20:00:00').getTime();
    const now = Date.now();

    return departureTime >= now ? 'On Time' : 'Departed';
  }
}
import { Inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Incident } from '../models/incident.model';
import { REST_URL } from '../app.config';

@Injectable({
  providedIn: 'root'
})
export class RestDataSource {
  constructor(
    private http: HttpClient,
    @Inject(REST_URL) private url: string
  ) {}

  private getHttpOptions() {
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Application-Name': 'CyberSafe-SOC'
      })
    };
  }

  getIncidents(): Observable<Incident[]> {
    return this.http
      .get<Incident[]>(this.url, this.getHttpOptions())
      .pipe(catchError((err) => this.handleError(err)));
  }

  saveIncident(incident: Incident): Observable<Incident> {
    return this.http
      .post<Incident>(this.url, incident, this.getHttpOptions())
      .pipe(catchError((err) => this.handleError(err)));
  }

  updateIncident(incident: Incident): Observable<Incident> {
    return this.http
      .put<Incident>(`${this.url}/${incident.id}`, incident, this.getHttpOptions())
      .pipe(catchError((err) => this.handleError(err)));
  }

  deleteIncident(id: string): Observable<Incident> {
    return this.http
      .delete<Incident>(`${this.url}/${id}`, this.getHttpOptions())
      .pipe(catchError((err) => this.handleError(err)));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Error de comunicación con el servidor SOC.';

    if (error.status === 0) {
      errorMessage =
        'No se puede conectar con el servidor API (http://localhost:3500). Verifica que json-server esté ejecutándose.';
    } else {
      errorMessage = `Error del servidor (${error.status}): ${error.message}`;
    }

    console.error('[CyberSafe SOC Error]:', error);
    return throwError(() => new Error(errorMessage));
  }
}
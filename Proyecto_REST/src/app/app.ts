import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Incident } from './models/incident.model';
import { RestDataSource } from './services/rest.datasource';


/* La BBDD tiene que inciarse en una terminal con este comando:
  *npx json-server --watch db.json --port 3500
  y se tiene que inciar la aplicación en una terminal distinta*/

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  incidents: Incident[] = [];
  selectedIncident: Incident = this.createEmptyIncident();
  isEditing = false;
  errorMessage: string | null = null;
  loading = false;

  severities = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];

  constructor(private dataSource: RestDataSource) {}

  ngOnInit(): void {
    this.loadIncidents();
  }

  loadIncidents(): void {
    this.loading = true;
    this.errorMessage = null;

    this.dataSource.getIncidents().subscribe({
      next: (data) => {
        this.incidents = data;
        this.loading = false;
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (
      !this.selectedIncident.title.trim() ||
      !this.selectedIncident.sourceIp.trim() ||
      !this.selectedIncident.affectedAsset.trim()
    ) {
      return;
    }

    this.errorMessage = null;

    if (this.isEditing && this.selectedIncident.id) {
      this.dataSource.updateIncident(this.selectedIncident).subscribe({
        next: (updated) => {
          const index = this.incidents.findIndex((i) => i.id === updated.id);
          if (index !== -1) {
            this.incidents[index] = updated;
          }
          this.resetForm();
        },
        error: (err: Error) => (this.errorMessage = err.message)
      });
    } else {
      const { id, ...newIncidentPayload } = this.selectedIncident;
      this.dataSource.saveIncident(newIncidentPayload).subscribe({
        next: (created) => {
          this.incidents.push(created);
          this.resetForm();
        },
        error: (err: Error) => (this.errorMessage = err.message)
      });
    }
  }

  editIncident(incident: Incident): void {
    this.selectedIncident = { ...incident };
    this.isEditing = true;
    this.errorMessage = null;
  }

  markAsResolved(incident: Incident): void {
    if (incident.resolved) return;

    const updatedPayload: Incident = { ...incident, resolved: true };
    this.errorMessage = null;

    this.dataSource.updateIncident(updatedPayload).subscribe({
      next: (updated) => {
        const index = this.incidents.findIndex((i) => i.id === updated.id);
        if (index !== -1) {
          this.incidents[index] = updated;
        }
        if (this.isEditing && this.selectedIncident.id === updated.id) {
          this.selectedIncident.resolved = true;
        }
      },
      error: (err: Error) => (this.errorMessage = err.message)
    });
  }

  deleteIncident(id?: string): void {
    if (!id) return;
    this.errorMessage = null;

    this.dataSource.deleteIncident(id).subscribe({
      next: () => {
        this.incidents = this.incidents.filter((i) => i.id !== id);
        if (this.isEditing && this.selectedIncident.id === id) {
          this.resetForm();
        }
      },
      error: (err: Error) => (this.errorMessage = err.message)
    });
  }

  resetForm(): void {
    this.selectedIncident = this.createEmptyIncident();
    this.isEditing = false;
  }

  private createEmptyIncident(): Incident {
    return {
      title: '',
      severity: 'MEDIUM',
      sourceIp: '',
      affectedAsset: '',
      resolved: false
    };
  }
}
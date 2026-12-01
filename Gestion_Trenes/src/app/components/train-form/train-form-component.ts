import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Train } from '../../models/train.model';

export interface TrainFormModel {
  id?: number;
  name: string;
  departureInput: string;
  destination: string;
}

@Component({
  selector: 'app-train-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './train-form-component.html',
  styleUrls: ['./train-form-component.css'],
})
export class TrainFormComponent implements OnChanges {
  @Input() trainToEdit: Train | null = null;
  @Output() saveTrain = new EventEmitter<Train>();
  @Output() cancelEdit = new EventEmitter<void>();

  formData: TrainFormModel = this.getEmptyForm();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['trainToEdit']) {
      if (this.trainToEdit) {
        this.formData = {
          id: this.trainToEdit.id,
          name: this.trainToEdit.name,
          departureInput: this.toDatetimeLocal(this.trainToEdit.departure),
          destination: this.trainToEdit.destination,
        };
      } else {
        this.formData = this.getEmptyForm();
      }
    }
  }

  onSubmit(): void {
    const trimmedName = this.formData.name.trim();
    const trimmedDestination = this.formData.destination.trim();
    if (!trimmedName || !trimmedDestination || !this.formData.departureInput) {
      return;
    }

    const trainPayload: Train = {
      id: this.formData.id ?? 0,
      name: trimmedName,
      departure: new Date(this.formData.departureInput),
      destination: trimmedDestination,
    };

    this.saveTrain.emit(trainPayload);
    this.formData = this.getEmptyForm();
  }

  onCancel(): void {
    this.formData = this.getEmptyForm();
    this.cancelEdit.emit();
  }

  private getEmptyForm(): TrainFormModel {
    return {
      name: '',
      departureInput: '2025-01-15T06:00',
      destination: '',
    };
  }

  private toDatetimeLocal(date: Date | string): string {
    const d = new Date(date);
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
}
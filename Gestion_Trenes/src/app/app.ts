import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header-component';
import { TrainFormComponent } from './components/train-form/train-form-component';
import { TrainListComponent } from './components/train-list/trainlist-component';
import { Train } from './models/train.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TrainListComponent, TrainFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  trains: Train[] = [
    {
      id: 1,
      name: 'intercity express',
      departure: new Date('2027-01-15T08:30:00'),
      destination: 'Madrid',
    },
    {
      id: 2,
      name: 'regional commuter',
      departure: new Date(),
      destination: 'Barcelona',
    },
    {
      id: 3,
      name: 'high speed train',
      departure: new Date('2025-01-14T18:15:00'),
      destination: 'Sevilla',
    },
    {
      id: 4,
      name: 'night sleeper',
      departure: new Date('2025-01-16T23:30:00'),
      destination: 'Valencia',
    },
    {
      id: 5,
      name: 'freight carrier',
      departure: new Date('2025-01-15T04:00:00'),
      destination: 'Bilbao',
    },
  ];

  selectedTrain: Train | null = null;
  searchTerm: string = '';

  onStartAdd(): void {
    this.selectedTrain = null;
  }

  onStartEdit(train: Train): void {
    this.selectedTrain = { ...train };
  }

  onCancelForm(): void {
    this.selectedTrain = null;
  }

  onSaveTrain(trainData: Train): void {
    if (this.selectedTrain && trainData.id) {
      this.trains = this.trains.map((t) => (t.id === trainData.id ? { ...trainData } : t));
    } else {
      const nextId =
        this.trains.length > 0 ? Math.max(...this.trains.map((t) => t.id)) + 1 : 1;
      this.trains = [...this.trains, { ...trainData, id: nextId }];
    }
    this.selectedTrain = null;
  }

  onDeleteTrain(id: number): void {
    this.trains = this.trains.filter((t) => t.id !== id);
    if (this.selectedTrain?.id === id) {
      this.selectedTrain = null;
    }
  }
}
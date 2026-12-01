import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ShowOnHoverDirective } from '../../directives/show-on-hover.directive';
import { Train } from '../../models/train.model';
import { TrainStatusPipe } from '../../pipes/train-status-pipe';

@Component({
  selector: 'app-train-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TrainStatusPipe,
    ShowOnHoverDirective,
  ],
  templateUrl: './trainlist-component.html',
  styleUrl: './trainlist-component.css',
})
export class TrainListComponent implements OnChanges {
  @Input() trains: Train[] = [];
  @Input() searchTerm: string = '';
  @Input() pageSize: number = 5;

  @Output() addTrain = new EventEmitter<void>();
  @Output() editTrain = new EventEmitter<Train>();
  @Output() deleteTrain = new EventEmitter<number>();
  @Output() searchChange = new EventEmitter<string>();

  currentPage: number = 1;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['searchTerm'] || changes['trains']) {
      this.currentPage = 1;
      const total = this.totalPages;
      if (this.currentPage > total) {
        this.currentPage = total;
      }
    }
  }

  get filteredTrains(): Train[] {
    const query = this.searchTerm.trim().toLowerCase();
    if (!query) {
      return this.trains;
    }
    return this.trains.filter(
      (train) =>
        train.name.toLowerCase().includes(query) ||
        train.destination.toLowerCase().includes(query)
    );
  }

  get totalItems(): number {
    return this.filteredTrains.length;
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.totalItems / this.pageSize));
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get paginatedTrains(): Train[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return this.filteredTrains.slice(startIndex, startIndex + this.pageSize);
  }

  get startItemIndex(): number {
    return this.totalItems === 0 ? 0 : (this.currentPage - 1) * this.pageSize + 1;
  }

  get endItemIndex(): number {
    return Math.min(this.currentPage * this.pageSize, this.totalItems);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  onSearchInput(value: string): void {
    this.searchTerm = value;
    this.currentPage = 1;
    this.searchChange.emit(value);
  }

  isDeparted(train: Train): boolean {
    const departureTime = new Date(train.departure).getTime();
    // const now = new Date('2025-01-14T20:00:00').getTime();
    const now = Date.now();
    return departureTime < now;
  }
}
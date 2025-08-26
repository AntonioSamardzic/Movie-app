import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie-model';

@Component({
  selector: 'app-item-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item-modal.html',
  styleUrls: ['./item-modal.scss'],
})
export class ItemModal {
  @Input() movie: Movie | null = null;
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }
}

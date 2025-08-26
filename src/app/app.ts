import { Component, signal } from '@angular/core';
import { ItemList } from './item-list/item-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ItemList],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('cinema-app');
}

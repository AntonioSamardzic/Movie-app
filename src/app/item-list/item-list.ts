import { Component, effect, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Movie } from '../models/movie-model';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { toObservable } from '@angular/core/rxjs-interop';
import { debounceTime } from 'rxjs';
import { ItemModal } from './item-modal/item-modal';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatProgressSpinnerModule,
    MatPaginatorModule,
    ItemModal,
  ],
  templateUrl: './item-list.html',
  styleUrls: ['./item-list.scss'],
})
export class ItemList {
  movies = signal<Movie[]>([]);
  searchTerm = signal('');
  isLoading = signal(true);
  totalMovies = signal(0);
  pageSize = signal(25);
  pageIndex = signal(0);
  selectedMovie = signal<Movie | null>(null);

  constructor(private http: HttpClient) {
    toObservable(this.searchTerm)
      .pipe(debounceTime(400))
      .subscribe(() => {
        this.pageIndex.set(0);
        this.loadMovies();
      });

    effect(() => {
      this.pageIndex();
      this.pageSize();
      this.loadMovies();
    });
  }

  loadMovies() {
    const page = this.pageIndex() + 1;
    const limit = this.pageSize();
    const search = this.searchTerm();

    this.http
      .get<
        Movie[]
      >(`/api/movies?_page=${page}&_limit=${limit}&q=${search}`, { observe: 'response' })
      .subscribe((response) => {
        const totalCount = response.headers.get('x-total-count');
        this.totalMovies.set(totalCount ? +totalCount : 0);
        this.movies.set(response.body ?? []);
        this.isLoading.set(false);
      });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
    this.loadMovies();
    this.scrollToTop();
  }

  scrollToTop() {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 500);
  }

  openModal(movie: Movie) {
    this.selectedMovie.set(movie);
  }

  closeModal() {
    this.selectedMovie.set(null);
  }
}

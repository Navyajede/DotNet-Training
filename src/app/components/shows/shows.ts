
import { Component, OnInit, inject } from '@angular/core';
import { ShowService } from '../../services/show';
import { Show } from '../../models/show';
import { ShowCard } from '../show-card/show-card';

@Component({
  selector: 'app-shows',
  standalone: true,
  imports: [ShowCard],
  templateUrl: './shows.html',
  styleUrl: './shows.css'
})
export class Shows implements OnInit {

  private showService = inject(ShowService);

  shows: Show[] = [];
  filteredShows: Show[] = [];

  loading = false;
  error = '';

  searchText = '';
  selectedLanguage = '';
  selectedGenre = '';
  selectedRating = '';
  selectedStatus = '';

  languages: string[] = [];
  genres: string[] = [];

  ngOnInit() {
    this.getShows();
  }

  getShows() {
    this.loading = true;
    this.error = '';

    this.showService.getAllShows().subscribe({
      next: (data: Show[]) => {
        this.shows = data;

        this.languages = [...new Set(
          data.map(s => s.language).filter((l): l is string => !!l)
        )];

        this.genres = [...new Set(data.flatMap(s => s.genres))];

        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load TV shows.';
        this.loading = false;
      }
    });
  }

  searchShows(event: Event) {
    const value = (event.target as HTMLInputElement).value.trim();
    this.searchText = value;

    if (!value) {
      this.getShows();
      return;
    }

    this.loading = true;
    this.error = '';

    this.showService.searchShows(value).subscribe({
      next: (data: { show: Show }[]) => {
        this.shows = data.map(item => item.show);
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.error = 'Search failed.';
        this.loading = false;
      }
    });
  }

  applyFilters() {
    this.filteredShows = this.shows.filter(show => {
      const languageMatch = !this.selectedLanguage ||
        show.language === this.selectedLanguage;

      const genreMatch = !this.selectedGenre ||
        show.genres.includes(this.selectedGenre);

      const rating = show.rating?.average;

      const ratingMatch = !this.selectedRating ||
        (this.selectedRating === 'high' && rating != null && rating >= 8) ||
        (this.selectedRating === 'medium' && rating != null && rating >= 6 && rating < 8) ||
        (this.selectedRating === 'low' && rating != null && rating < 6);

      const statusMatch = !this.selectedStatus ||
        show.status === this.selectedStatus;

      return languageMatch && genreMatch && ratingMatch && statusMatch;
    });
  }

  clearFilters() {
    this.selectedLanguage = '';
    this.selectedGenre = '';
    this.selectedRating = '';
    this.selectedStatus = '';
    this.applyFilters();
  }
}

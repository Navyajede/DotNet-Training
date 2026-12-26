
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie';
import { movies } from '../../data/movies';
import { MovieCard } from '../movie-card/movie-card';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, MovieCard,FormsModule],
  templateUrl: './movies.html',
  styleUrl: './movies.css'
})
export class Movies {

  allMovies: Movie[] = movies;

  selectedLanguage: string = 'All';
  selectedStatus: string = 'All';

  get filteredMovies(): Movie[] {
    return this.allMovies.filter(movie => {

      const languageMatch =
        this.selectedLanguage === 'All' ||
        movie.language === this.selectedLanguage;

      const statusMatch =
        this.selectedStatus === 'All' ||
        movie.status === this.selectedStatus;

      return languageMatch && statusMatch;
    });
  }
}

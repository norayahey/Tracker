package com.movietracker.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.movietracker.entity.Movie;
import com.movietracker.entity.MovieStatus;
import com.movietracker.exception.MovieNotFoundException;
import com.movietracker.repository.MovieRepository;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class MovieServiceTest {

    @Mock
    private MovieRepository movieRepository;

    @InjectMocks
    private MovieService movieService;

    @Test
    void addMovie_savesTrimmedTitleWithToWatchStatus() {
        when(movieRepository.save(any(Movie.class))).thenAnswer(call -> call.getArgument(0));

        Movie result = movieService.addMovie("  Inception  ");

        assertEquals("Inception", result.getTitle());
        assertEquals(MovieStatus.TO_WATCH, result.getStatus());
    }

    @Test
    void addMovie_withBlankTitle_throwsAndDoesNotSave() {
        assertThrows(IllegalArgumentException.class, () -> movieService.addMovie("   "));

        verify(movieRepository, never()).save(any(Movie.class));
    }

    @Test
    void changeStatus_updatesStatusOfExistingMovie() {
        Movie movie = new Movie("Inception", MovieStatus.TO_WATCH);
        when(movieRepository.findById(1L)).thenReturn(Optional.of(movie));
        when(movieRepository.save(any(Movie.class))).thenAnswer(call -> call.getArgument(0));

        Movie result = movieService.changeStatus(1L, MovieStatus.WATCHED);

        assertEquals(MovieStatus.WATCHED, result.getStatus());
    }

    @Test
    void updateTitle_changesTitleOfExistingMovie() {
        Movie movie = new Movie("Incepton", MovieStatus.TO_WATCH);
        when(movieRepository.findById(1L)).thenReturn(Optional.of(movie));
        when(movieRepository.save(any(Movie.class))).thenAnswer(call -> call.getArgument(0));

        Movie result = movieService.updateTitle(1L, "Inception");

        assertEquals("Inception", result.getTitle());
    }

    @Test
    void deleteMovie_removesExistingMovie() {
        Movie movie = new Movie("Inception", MovieStatus.TO_WATCH);
        when(movieRepository.findById(1L)).thenReturn(Optional.of(movie));

        movieService.deleteMovie(1L);

        verify(movieRepository).delete(movie);
    }

    @Test
    void deleteMovie_withUnknownId_throwsMovieNotFoundException() {
        when(movieRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(MovieNotFoundException.class, () -> movieService.deleteMovie(99L));

        verify(movieRepository, never()).delete(any(Movie.class));
    }
}

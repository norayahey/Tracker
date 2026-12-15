package com.movietracker.service;

import com.movietracker.entity.Movie;
import com.movietracker.entity.MovieStatus;
import com.movietracker.exception.MovieNotFoundException;
import com.movietracker.repository.MovieRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class MovieService {

    private static final int MAX_TITLE_LENGTH = 255;

    private final MovieRepository movieRepository;

    public MovieService(MovieRepository movieRepository) {
        this.movieRepository = movieRepository;
    }

    // New movies start as TO_WATCH
    public Movie addMovie(String title) {
        Movie movie = new Movie(validateTitle(title), MovieStatus.TO_WATCH);
        return movieRepository.save(movie);
    }

    public List<Movie> getAllMovies() {
        return movieRepository.findAll();
    }

    public Movie updateTitle(Long id, String title) {
        Movie movie = findMovie(id);
        movie.setTitle(validateTitle(title));
        return movieRepository.save(movie);
    }

    public Movie changeStatus(Long id, MovieStatus status) {
        if (status == null) {
            throw new IllegalArgumentException("Status must be WATCHED or TO_WATCH");
        }
        Movie movie = findMovie(id);
        movie.setStatus(status);
        return movieRepository.save(movie);
    }

    public void deleteMovie(Long id) {
        Movie movie = findMovie(id);
        movieRepository.delete(movie);
    }

    private Movie findMovie(Long id) {
        return movieRepository.findById(id).orElseThrow(() -> new MovieNotFoundException(id));
    }

    private String validateTitle(String title) {
        if (title == null || title.isBlank()) {
            throw new IllegalArgumentException("Title must not be empty");
        }
        String trimmed = title.trim();
        if (trimmed.length() > MAX_TITLE_LENGTH) {
            throw new IllegalArgumentException("Title must be at most " + MAX_TITLE_LENGTH + " characters");
        }
        return trimmed;
    }
}

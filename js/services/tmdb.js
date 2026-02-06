import { TMDB_API_KEY } from '../config.js';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

export async function fetchPopularMovies(page = 1) {
    if (TMDB_API_KEY === 'YOUR_API_KEY') {
        console.error('TMDB API Key not set');
        return [];
    }

    try {
        const response = await fetch(`${BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=${page}`);
        if (!response.ok) {
            throw new Error(`TMDB API Error: ${response.status}`);
        }
        const data = await response.json();
        return data.results.map(movie => ({
            id: movie.id,
            title: movie.title,
            posterPath: movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : null,
            overview: movie.overview,
            rating: movie.vote_average
        }));
    } catch (error) {
        console.error('Failed to fetch movies:', error);
        return [];
    }
}

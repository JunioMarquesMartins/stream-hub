import { fetchPopularMovies } from './services/tmdb.js';
import { launchApp, STREAMING_APPS } from './utils/luna.js';
import { SpatialNavigation } from './spatial-nav.js';

class App {
    constructor() {
        this.gridElement = document.getElementById('movie-grid');
        this.spatialNav = new SpatialNavigation('.grid-container', '.movie-card');
    }

    async init() {
        console.log('StreamHub initializing...');
        this.updateClock();
        setInterval(() => this.updateClock(), 60000);

        await this.loadMovies();

        // Initialize spatial nav after content is loaded
        this.spatialNav.init();
    }

    updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        document.getElementById('clock').textContent = timeString;
    }

    async loadMovies() {
        this.gridElement.innerHTML = '<div class="loading">Loading...</div>';

        const movies = await fetchPopularMovies();

        this.gridElement.innerHTML = ''; // Clear loading

        if (movies.length === 0) {
            this.gridElement.innerHTML = '<div class="loading">No movies found. Please check API Key.</div>';
            return;
        }

        const fragment = document.createDocumentFragment();

        movies.forEach(movie => {
            const card = document.createElement('div');
            card.className = 'movie-card';
            card.tabIndex = -1; // Make focusable conceptually, though we manage class manually
            card.dataset.id = movie.id;

            // On Click (Enter key triggers this too)
            card.addEventListener('click', () => this.onMovieSelect(movie));

            const img = document.createElement('img');
            img.src = movie.posterPath || 'assets/placeholder.png'; // Fallback needed in real app
            img.alt = movie.title;

            const meta = document.createElement('div');
            meta.className = 'meta';

            const title = document.createElement('h3');
            title.textContent = movie.title;

            const rating = document.createElement('span');
            rating.className = 'rating';
            rating.textContent = `${Math.round(movie.rating * 10)}% Match`;

            meta.appendChild(title);
            meta.appendChild(rating);

            card.appendChild(img);
            card.appendChild(meta);
            fragment.appendChild(card);
        });

        this.gridElement.appendChild(fragment);
        console.log(`Loaded ${movies.length} movies`);
    }

    onMovieSelect(movie) {
        console.log('Selected movie:', movie.title);
        // For this demo, let's just launch YouTube with a query for the movie trailer
        // In a real app, this might show a details page first with a "Watch" button

        const params = {
            id: 'v',
            contentId: 'dQw4w9WgXcQ' // Rickroll as placeholder trailer ID :D 
            // In reality we'd search youtube: `results?search_query=${encodeURIComponent(movie.title + ' trailer')}`
        };

        // Attempting to launch YouTube (common on webOS)
        launchApp(STREAMING_APPS.YOUTUBE, params)
            .catch(() => {
                // If YouTube fails, maybe try browser search
                launchApp(STREAMING_APPS.BROWSER, { location: `https://www.google.com/search?q=${encodeURIComponent(movie.title)}` });
            });
    }
}

// Start App
const app = new App();
window.addEventListener('load', () => app.init());

// Sample movie data
// Sample movie data (update with correct poster paths)
const movies = {
    "trending": [
        { "title": "War 2", "year": "2025", "genre": "Action, Thriller, Spy", "rating": "8.8", "image": "images/war2.jpg" },
        { "title": "Coolie", "year": "2025", "genre": "Action, Crime", "rating": "8.5", "image": "images/coolie.jpg" },
        { "title": "Sikandar", "year": "2025", "genre": "Action, Drama", "rating": "8.2", "image": "images/sikandar.jpg" },
        { "title": "Superman", "year": "2025", "genre": "Superhero, Sci-Fi", "rating": "8.7", "image": "images/sup4.jpg" },
        { "title": "How to Train Your Dragon", "year": "2025", "genre": "Animation, Fantasy, Adventure", "rating": "8.9", "image":"images/_How_To_Train_Your_Dragon_2025_Poster.jpg" },
        { "title": "The Fantastic Four: First Steps", "year": "2025", "genre": "Superhero, Sci-Fi, Action", "rating": "8.4", "image": "images/fan4.jpg" }
    ]
    // add other categories as needed...
};

// Function to create movie card with posters
function createMovieCard(movie, isMain = false) {
    const card = document.createElement('div');
    card.className = isMain ? 'movie-card' : 'category-card';

    const posterSrc = movie.image ? movie.image : 'images/default-poster.jpg';

    if (isMain) {
        card.innerHTML = `
            <div class="movie-poster">
                <img src="${posterSrc}" alt="${movie.title}" class="poster-img" />
                <div class="play-overlay">
                    <div class="play-btn">▶</div>
                </div>
            </div>
            <div class="movie-info">
                <div class="movie-title">${movie.title}</div>
                <div class="movie-meta">
                    ${movie.year} • ${movie.genre} ${movie.rating ? '• ⭐ ' + movie.rating : ''}
                </div>
            </div>
        `;
    } else {
        card.innerHTML = `
            <div class="movie-poster-small">
                <img src="${posterSrc}" alt="${movie.title}" class="poster-img-small" />
            </div>
            <div style="font-size: 0.9rem; font-weight: 600; text-align: center;">${movie.title}</div>
            <div style="font-size: 0.8rem; color: #aaa; text-align: center;">${movie.year} • ${movie.genre}</div>
        `;
    }

    card.addEventListener('click', () => {
        playMovie(movie);
    });

    return card;
}


// Function to handle movie play
function playMovie(movie) {
    alert(`Playing: ${movie.title}\n\nThis would open the video player in a real application.`);
}

// Function to populate movie sections
function populateMovies() {
    // Populate trending movies
    const trendingGrid = document.getElementById('trending-grid');
    if (trendingGrid) {
        movies.trending.forEach(movie => {
            trendingGrid.appendChild(createMovieCard(movie, true));
        });
    }

    // Populate category scrolls
    const actionScroll = document.getElementById('action-scroll');
    if (actionScroll) {
        movies.action.forEach(movie => {
            actionScroll.appendChild(createMovieCard(movie));
        });
    }

    const comedyScroll = document.getElementById('comedy-scroll');
    if (comedyScroll) {
        movies.comedy.forEach(movie => {
            comedyScroll.appendChild(createMovieCard(movie));
        });
    }

    const dramaScroll = document.getElementById('drama-scroll');
    if (dramaScroll) {
        movies.drama.forEach(movie => {
            dramaScroll.appendChild(createMovieCard(movie));
        });
    }
}

// Search functionality
function initializeSearch() {
    const searchBox = document.querySelector('.search-box');
    if (searchBox) {
        searchBox.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const searchTerm = this.value.toLowerCase();
                if (searchTerm) {
                    handleSearch(searchTerm);
                }
            }
        });
    }
}

// Handle search function
function handleSearch(searchTerm) {
    console.log(`Searching for: ${searchTerm}`);
    alert(`Searching for: "${searchTerm}"\n\nIn a real application, this would filter the movie catalog.`);
    // Here you would implement actual search functionality
}

// Profile button functionality
function initializeProfileButton() {
    const profileBtn = document.querySelector('.profile-btn');
    if (profileBtn) {
        profileBtn.addEventListener('click', () => {
            alert('This would open the sign-in/profile page in a real application.');
        });
    }
}

// CTA buttons functionality
function initializeCTAButtons() {
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const buttonText = btn.textContent;
            alert(`"${buttonText}" clicked!\n\nThis would redirect to the ${buttonText.toLowerCase()} page in a real application.`);
        });
    });
}

// Navigation functionality
function initializeNavigation() {
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionName = link.textContent;
            alert(`Navigating to: ${sectionName}\n\nThis would load the ${sectionName.toLowerCase()} section in a real application.`);
        });
    });
}

// Header scroll effect
function initializeScrollEffects() {
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (header) {
            if (window.scrollY > 100) {
                header.style.background = 'rgba(26, 37, 47, 0.95)';
            } else {
                header.style.background = 'linear-gradient(135deg, #1a252f 0%, #2c3e50 100%)';
            }
        }
    });
}

// Add loading animation
function showLoadingState() {
    console.log('Loading FlexMovies...');
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    showLoadingState();
    populateMovies();
    initializeSearch();
    initializeProfileButton();
    initializeCTAButtons();
    initializeNavigation();
    initializeScrollEffects();
    
    console.log('FlexMovies initialized successfully!');
});

// Additional utility functions
const FlexMoviesUtils = {
    // Add movie to favorites
    addToFavorites: function(movie) {
        console.log(`Added ${movie.title} to favorites`);
        alert(`${movie.title} added to your favorites!`);
    },
    
    // Share movie
    shareMovie: function(movie) {
        console.log(`Sharing ${movie.title}`);
        alert(`Sharing: ${movie.title}`);
    },
    
    // Get movie recommendations
    getRecommendations: function(genre) {
        const recommendations = movies[genre.toLowerCase()] || [];
        return recommendations.slice(0, 3);
    },
    
    // Filter movies by rating
    filterByRating: function(minRating) {
        return movies.trending.filter(movie => 
            parseFloat(movie.rating) >= minRating
        );
    }
};

// Export for use in other files if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { movies, FlexMoviesUtils };
}
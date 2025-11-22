document.addEventListener('DOMContentLoaded', () => {
    const fetchMoviesButton = document.getElementById('fetchMovies');
    const clearMoviesButton = document.getElementById('clearMovies');
    const searchInput = document.getElementById('searchInput');
    const moviesContainer = document.getElementById('moviesContainer');
    const movieTemplate = document.getElementById('movieTemplate');
    const loadingIndicator = document.getElementById('loading');
    const errorMessage = document.getElementById('errorMessage');

    let allMovies = [];

    const toggleLoading = (show) => {
        loadingIndicator.classList.toggle('hidden', !show);
    };

    const toggleError = (show) => {
        errorMessage.classList.toggle('hidden', !show);
    };

    const renderMovies = (movies) => {
        moviesContainer.innerHTML = '';
        if (movies.length === 0) {
            moviesContainer.innerHTML = '<p>Nenhum filme encontrado para o filtro atual.</p>';
        }

        movies.forEach(movie => {
            const movieCard = document.importNode(movieTemplate.content, true);
            movieCard.querySelector('.movie-poster').src = movie.imagem;
            movieCard.querySelector('.movie-poster').alt = `Pôster do filme ${movie.nome}`;
            movieCard.querySelector('.movie-title').textContent = movie.nome;
            movieCard.querySelector('.movie-year').textContent = `Ano: ${movie.ano}`;
            movieCard.querySelector('.movie-director').textContent = `Diretor: ${movie.diretor}`;
            movieCard.querySelector('.movie-description').textContent = movie.descricao;
            movieCard.querySelector('.movie-link').href = movie.link;
            const genresContainer = movieCard.querySelector('.movie-genres');
            movie.genero.forEach(genre => {
                const genreTag = document.createElement('span');
                genreTag.className = 'genre-tag';
                genreTag.textContent = genre;
                genresContainer.appendChild(genreTag);
            });
            moviesContainer.appendChild(movieCard);
        });
    };

    const fetchMovies = async () => {
        if (allMovies.length > 0) {
            renderMovies(allMovies);
            return;
        }
        toggleLoading(true);
        toggleError(false);
        moviesContainer.innerHTML = '';
        try {
            const response = await fetch('data.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            allMovies = await response.json();
            renderMovies(allMovies);
        } catch (error) {
            toggleError(true);
        } finally {
            toggleLoading(false);
        }
    };

    const clearMovies = () => {
        moviesContainer.innerHTML = '';
        searchInput.value = '';
    };

    const handleSearch = () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        if (!searchTerm) {
            renderMovies(allMovies);
            return;
        }
        const filteredMovies = allMovies.filter(movie => {
            const title = movie.nome.toLowerCase();
            const director = movie.diretor.toLowerCase();
            const genres = movie.genero.join(' ').toLowerCase();

            return title.includes(searchTerm) || 
                   director.includes(searchTerm) || 
                   genres.includes(searchTerm);
        });
        renderMovies(filteredMovies);
    };

    fetchMoviesButton.addEventListener('click', fetchMovies);
    clearMoviesButton.addEventListener('click', clearMovies);
    searchInput.addEventListener('input', handleSearch);
});
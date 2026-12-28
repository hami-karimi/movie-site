let movies = [];
let genres = [];
const moviesGrid = document.querySelector(".movies-grid");
const apiKey = "ddcd8c355921919f99426fdb6eb137c6";

function buildUrlMf() {
  const url = new URL("https://api.themoviedb.org/3/movie/popular");
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("language", "en-US");
  url.searchParams.set("page", 1);
  return url;
}
function buildUrlMg() {
  const url = new URL("https://api.themoviedb.org/3/genre/movie/list");
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("language", "en-US");
  return url;
}
console.log(buildUrlMf().toString());
console.log(buildUrlMg().toString());

async function fetchMovies() {
  const response = await fetch(buildUrlMf());
  if (!response.ok) {
    throw new Error("it wa at this moment we knew..... we fucked up");
  }
  const data = await response.json();
  movies = data.results;
}
async function fetchGenres() {
  const response = await fetch(buildUrlMg());
  if (!response.ok) {
    throw new Error("it wa at this moment we knew..... we fucked up");
  }
  const data = await response.json();
  genres = data.genres;
}
Promise.all([fetchMovies(), fetchGenres()]).then(() => {
  const preparedMovies = prepareMovies(movies, genres);
  preparedMovies.forEach((movie) => {
    const movieCard = createMovieCard(movie);
    moviesGrid.appendChild(movieCard);
  });
});
function prepareMovies(movies, genres) {
  return movies.map((movie) => {
    const movieGenres = movie.genre_ids
      .map((genreId) => {
        const foundGenre = genres.find((genre) => {
          return genre.id === genreId;
        });
        if (foundGenre) {
          return foundGenre.name;
        }
        return null;
      })
      .filter((genreName) => {
        return genreName !== null;
      });
    return {
      id: movie.id,
      title: movie.title,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      rating: movie.vote_average,
      genres: movieGenres,
    };
  });
}
function createMovieCard(movie) {
  const movieCard = document.createElement("article");
  movieCard.classList.add("movie-card");
  const moviePicture = document.createElement("img");
  moviePicture.classList.add("movie-card__poster");
  const movieInfo = document.createElement("div");
  movieInfo.classList.add("movie-card__content");
  const movieTitle = document.createElement("h2");
  movieTitle.classList.add("movie-card__title");
  const movieGenre = document.createElement("p");
  movieGenre.classList.add("movie-card__genres");
  const cardFooter = document.createElement("div");
  cardFooter.classList.add("movie-card__footer");
  const rating = document.createElement("div");
  rating.classList.add("movie-card__rating");
  const rateStar = document.createElement("span");
  rateStar.classList.add("movie-card__star");
  const rateNumber = document.createElement("span");
  rateNumber.classList.add("movie-card__number");
  const moreInfo = document.createElement("button");
  moreInfo.classList.add("movie-card__info");
  movieCard.appendChild(moviePicture);
  movieCard.appendChild(movieInfo);
  movieInfo.appendChild(movieTitle);
  movieInfo.appendChild(movieGenre);
  movieInfo.appendChild(cardFooter);
  cardFooter.appendChild(rating);
  cardFooter.appendChild(moreInfo);
  rating.appendChild(rateStar);
  rating.appendChild(rateNumber);
  moviePicture.src = movie.poster;
  moviePicture.alt = movie.title;
  movieTitle.textContent = movie.title;
  movieGenre.textContent = movie.genres.join(", ");
  rateStar.textContent = "★";
  rateNumber.textContent = movie.rating;
  moreInfo.textContent = "View Info";
  return movieCard;
}

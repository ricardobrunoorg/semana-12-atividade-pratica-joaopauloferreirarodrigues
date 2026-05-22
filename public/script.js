const API_KEY ="fcc475264d5a77fd02270595599d4a4d";

const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

const searchInput = document.getElementById("search");
const btnSearch = document.getElementById("btnSearch");
const movieList = document.getElementById("movie-list");
const messageEl = document.getElementById("message");

async function fetchMovies(query = "") {

  let url;
  if (query) {
    url = `${BASE_URL}/search/movie?api_key=${API_KEY}&language=pt-BR&query=${encodeURIComponent(query)}`;
  } else {
    url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=pt-BR&page=1`;
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.status}`);
  }

  const data = await response.json(); 
  return data.results;               
}

function createMovieCard(movie) {
  const card = document.createElement("div");
  card.classList.add("card");

  const poster = document.createElement("img");
  poster.classList.add("card-poster");
  poster.src = movie.poster_path
    ? IMG_URL + movie.poster_path
    : "https://via.placeholder.com/500x750?text=Sem+Imagem";
  poster.alt = movie.title;

  const content = document.createElement("div");
  content.classList.add("card-content");

  const title = document.createElement("h2");
  title.classList.add("card-title");
  title.textContent = movie.title;

  const year = document.createElement("span");
  year.classList.add("card-year");
  year.textContent = movie.release_date
    ? movie.release_date.substring(0, 4)
    : "Ano desconhecido";

  const rating = document.createElement("span");
  rating.classList.add("card-rating");
  rating.textContent = `⭐ ${movie.vote_average.toFixed(1)}`;

  const info = document.createElement("div");
  info.classList.add("card-info");
  info.appendChild(year);
  info.appendChild(rating);

  const overview = document.createElement("p");
  overview.classList.add("card-overview");
  let sinopse = movie.overview || "Sinopse não disponível.";
  if (sinopse.length > 150) {
    sinopse = sinopse.substring(0, 150) + "...";
  }
  overview.textContent = sinopse;

  content.appendChild(title);
  content.appendChild(info);
  content.appendChild(overview);

  card.appendChild(poster);
  card.appendChild(content);

  return card;
}

function renderMovies(movies) {
  movieList.innerHTML = ""; 

  if (!movies || movies.length === 0) {
    showMessage("Nenhum filme encontrado. 😕");
    return;
  }

  showMessage("");

  movies.forEach((movie) => {
    const card = createMovieCard(movie);
    movieList.appendChild(card);
  });
}

function showMessage(text) {
  messageEl.textContent = text;
}

async function loadMovies(query = "") {
  try {
    showMessage("Carregando filmes...");
    const movies = await fetchMovies(query);
    renderMovies(movies);
  } catch (error) {
    console.error(error);
    showMessage("Ocorreu um erro ao buscar os filmes. Tente novamente.");
  }
}

function init() {

  loadMovies();

  btnSearch.addEventListener("click", () => {
    const query = searchInput.value.trim();
    loadMovies(query);
  });

  searchInput.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
      const query = searchInput.value.trim();
      loadMovies(query);
    }
  });
}

init();



  
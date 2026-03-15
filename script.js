let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
const movieContainer = document.getElementById("movieContainer");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("movieModal");
const addToWatchlistBtn = document.getElementById("addToWatchlistBtn");
const downloadBtn = document.getElementById("downloadBtn");
const contactModal = document.getElementById("contactModal");
const feedbackModal = document.getElementById("feedbackModal");
const loadBtn = document.getElementById("loadMoreBtn");
let visibleCount = 10;
let currentList = movies;
function displayMovies(list) {
  currentList = list;
  movieContainer.innerHTML = "";
  list.slice(0, visibleCount).forEach((movie) => {
    movieContainer.innerHTML += `
    <div class="movie-card" onclick="openModal(${movie.id})">
    <img src="${movie.Image}" alt="${movie.title}" />
    <h2>${movie.title}</h2>
  
    </div>
    `;
  });
  toggleLoadButton();
}

displayMovies(movies);
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(query),
  );
  displayMovies(filteredMovies);
});

function filterByCategory(category) {
  if (category.toLowerCase() === "all") {
    displayMovies(movies);
    return;
  }

  const filtered = movies.filter((movie) =>
    movie.genre.toLowerCase().includes(category.toLowerCase()),
  );

  displayMovies(filtered);
}
function loadMoreMovies() {
  visibleCount += 10;
  displayMovies(currentList);
}

// Make function global (for onclick in HTML)
window.filterByCategory = filterByCategory;

function openModal(id) {
  const movie = movies.find((m) => m.id === id);
  if (!movie) return;
  currentMovie = movie;
  document.getElementById("modalImage").src = movie.Image;
  document.getElementById("modalTitle").textContent = movie.title;
  document.getElementById("modalGenre").textContent = movie.genre;
  document.getElementById("modalYear").textContent = movie.year;
  document.getElementById("modalDescription").textContent = movie.description;
  
  addToWatchlistBtn.onclick = () => addToWatchlist(movie);

  // Download button
  downloadBtn.onclick = () => downloadMovie(currentMovie.downloadUrl);

  const modal = document.getElementById("movieModal");
  modal.style.display = "block";
  modal.classList.add("show"); 

  
}
function closeModal() {
  modal.style.display = "none";
}

function goHome() {
  displayMovies(movies);
  // Scroll to top or show your main movie container
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openWatchlist() {
  const saved = JSON.parse(localStorage.getItem("watchlist")) || [];
  movieContainer.innerHTML = "";
  if (saved.length === 0) {
    movieContainer.innerHTML = "<h3>Your watchlist is empty</h3>";
    return;
  }
  saved.forEach((movie) => {
    movieContainer.innerHTML += `
    <div class= "movie-card" onclick="openModal(${movie.id})">
    <img src="${movie.Image}" alt="${movie.title}">
    <h2> ${movie.title}</h2>
    </div>
    `;
  });
  window.openWatchlist = openWatchlist;
}
function addToWatchlist(movie) {
  const index = watchlist.findIndex((m) => m.id === movie.id);
  if (index === -1) {
    watchlist.push(movie);
    alert("Added to watchlist");
  } else {
    watchlist.splice(index, 1);
    alert("Removed from watchlist");
  }
  localStorage.setItem("watchlist", JSON.stringify(watchlist));
}
function downloadMovie(url) {
  window.open(url, "_blank");
}
function openContact() {
  contactModal.style.display = "block";
  setTimeout(() => (contactModal.style.opacity = "1"), 10); // fade in
}

function closeContact() {
  contactModal.style.opacity = "0";
  setTimeout(() => (contactModal.style.display = "none"), 300); // match CSS transition
}

function openFeedback() {
  feedbackModal.style.display = "block";
  setTimeout(() => (feedbackModal.style.opacity = "1"), 10);
}

function closeFeedback() {
  feedbackModal.style.opacity = "0";
  setTimeout(() => (feedbackModal.style.display = "none"), 300);
}

// function submitFeedback() {
//   alert("Thank you for your feedback!");
//   closeFeedback();
// }
function toggleMenu() {
  document.querySelector(".hamburger").classList.toggle("active");
  document.getElementById("sideMenu").classList.toggle("active");
  document.getElementById("overlay").classList.toggle("active");
}

function closeMenu() {
  document.querySelector(".hamburger").classList.remove("active");
  document.getElementById("sideMenu").classList.remove("active");
  document.getElementById("overlay").classList.remove("active");
}
function loadMoreMovies() {
  visibleCount += 10;
  displayMovies(currentList);
}

function toggleLoadButton() {
  const loadBtn = document.getElementById("loadMoreBtn");
  if (!loadBtn) return;

  if (visibleCount >= currentList.length) {
    loadBtn.style.display = "none";
  } else {
    loadBtn.style.display = "block";
  }
}

// Attach click event
const LoadBtn = document.getElementById("loadMoreBtn");
loadBtn.addEventListener("click", loadMoreMovies);

// Initial display
displayMovies(currentList);
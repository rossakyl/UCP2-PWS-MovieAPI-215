// Logika Dashboard Admin (Manage Movies & Genres)
checkAuth('admin');

document.addEventListener('DOMContentLoaded', () => {
  loadMovies();
  loadGenres();
});

// --- LOAD DATA (READ) ---
async function loadMovies() {
  const res = await fetch('/api/admin/movies', {
    headers: { 'Authorization': `Bearer ${getToken()}` }
  });
  const data = await res.json();
  const tbody = document.getElementById('movie-list');
  if (!tbody) return;
  tbody.innerHTML = '';

  data.data.forEach(m => {
    tbody.innerHTML += `
      <tr>
        <td>${m.id}</td>
        <td>${m.title}</td>
        <td>${m.genre_name}</td>
        <td>${m.release_year}</td>
        <td>${m.rating}</td>
        <td>
          <button onclick="editMovie(${m.id}, '${m.title}', ${m.genre_id}, ${m.release_year}, ${m.rating})" class="btn btn-warning">Edit</button>
          <button onclick="deleteMovie(${m.id})" class="btn btn-danger">Delete</button>
        </td>
      </tr>
    `;
  });
}

async function loadGenres() {
  const res = await fetch('/api/admin/genres', {
    headers: { 'Authorization': `Bearer ${getToken()}` }
  });
  const data = await res.json();
  const tbody = document.getElementById('genre-list');
  if (!tbody) return;
  tbody.innerHTML = '';

  data.data.forEach(g => {
    tbody.innerHTML += `
      <tr>
        <td>${g.id}</td>
        <td>${g.name}</td>
        <td>${g.description}</td>
        <td>
          <button onclick="editGenre(${g.id}, '${g.name}', '${g.description}')" class="btn btn-warning">Edit</button>
          <button onclick="deleteGenre(${g.id})" class="btn btn-danger">Delete</button>
        </td>
      </tr>
    `;
  });
}

// --- SEARCH FUNCTIONS ---
function searchMovies() {
  const input = document.getElementById('search-movie').value.toLowerCase();
  const rows = document.querySelectorAll('#movie-list tr');

  rows.forEach(row => {
    const title = row.getElementsByTagName('td')[1]?.textContent.toLowerCase() || '';
    const genre = row.getElementsByTagName('td')[2]?.textContent.toLowerCase() || '';
    
    if (title.includes(input) || genre.includes(input)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
}

function searchGenres() {
  const input = document.getElementById('search-genre').value.toLowerCase();
  const rows = document.querySelectorAll('#genre-list tr');

  rows.forEach(row => {
    const name = row.getElementsByTagName('td')[1]?.textContent.toLowerCase() || '';
    const desc = row.getElementsByTagName('td')[2]?.textContent.toLowerCase() || '';
    
    if (name.includes(input) || desc.includes(input)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
}

// --- MODAL / FORM TOGGLE ---
function showAddGenreModal() {
  document.getElementById('genre-form').reset();
  document.getElementById('genre-id').value = '';
  document.getElementById('genre-form-title').innerText = 'Tambah Genre Baru';
  document.getElementById('genre-form').style.display = 'block';
}

function hideGenreForm() {
  document.getElementById('genre-form').style.display = 'none';
}

function showAddMovieModal() {
  document.getElementById('movie-form').reset();
  document.getElementById('movie-id').value = '';
  document.getElementById('movie-form-title').innerText = 'Tambah Film Baru';
  document.getElementById('movie-form').style.display = 'block';
}

function hideMovieForm() {
  document.getElementById('movie-form').style.display = 'none';
}

// --- FITUR EDIT (FILL FORM) ---
function editGenre(id, name, description) {
  document.getElementById('genre-id').value = id;
  document.getElementById('genre-name').value = name;
  document.getElementById('genre-description').value = description;
  document.getElementById('genre-form-title').innerText = 'Edit Genre';
  document.getElementById('genre-form').style.display = 'block';
}

function editMovie(id, title, genreId, year, rating) {
  document.getElementById('movie-id').value = id;
  document.getElementById('movie-title').value = title;
  document.getElementById('movie-genre-id').value = genreId;
  document.getElementById('movie-year').value = year;
  document.getElementById('movie-rating').value = rating;
  document.getElementById('movie-form-title').innerText = 'Edit Film';
  document.getElementById('movie-form').style.display = 'block';
}

// --- CREATE & UPDATE (SAVE) ---
document.addEventListener('submit', async (e) => {
  if (e.target.id === 'genre-form') {
    e.preventDefault();
    const id = document.getElementById('genre-id').value;
    const name = document.getElementById('genre-name').value;
    const description = document.getElementById('genre-description').value;

    const method = id ? 'PUT' : 'POST';
    const url = id ? `/api/admin/genres/${id}` : '/api/admin/genres';

    await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`
      },
      body: JSON.stringify({ name, description })
    });

    hideGenreForm();
    loadGenres();
  }

  if (e.target.id === 'movie-form') {
    e.preventDefault();
    const id = document.getElementById('movie-id').value;
    const title = document.getElementById('movie-title').value;
    const genre_id = document.getElementById('movie-genre-id').value;
    const release_year = document.getElementById('movie-year').value;
    const rating = document.getElementById('movie-rating').value;

    const method = id ? 'PUT' : 'POST';
    const url = id ? `/api/admin/movies/${id}` : '/api/admin/movies';

    await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`
      },
      body: JSON.stringify({ title, genre_id, release_year, rating })
    });

    hideMovieForm();
    loadMovies();
  }
});

// --- DELETE ---
async function deleteMovie(id) {
  if (!confirm('Hapus film ini?')) return;
  await fetch(`/api/admin/movies/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${getToken()}` }
  });
  loadMovies();
}

async function deleteGenre(id) {
  if (!confirm('Hapus genre ini?')) return;
  await fetch(`/api/admin/genres/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${getToken()}` }
  });
  loadGenres();
}
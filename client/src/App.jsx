import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MovieList from './components/MovieList';
import MovieForm from './components/MovieForm';
import FilterControls from './components/FilterControls';
import Header from './Header';
import About from './About';
import Login from './pages/Login';
import Register from './pages/Register';
import { AuthProvider, useAuth } from './context/AuthContext';
import './App.css';
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function HomePage() {
  const { user } = useAuth();

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [sortOrder, setSortOrder] = useState('default');

  const [showForm, setShowForm] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);

  const fetchMovies = async () => {
    try {
            const response = await fetch(`${API_BASE_URL}/api/movies`, {        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Failed to load movies');
      }

      const data = await response.json();
      setMovies(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  let ignore = false;

  const loadMovies = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/movies', {
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Failed to load movies');
      }

      const data = await response.json();

      if (!ignore) {
        setMovies(data);
        setError('');
      }
    } catch (err) {
      if (!ignore) {
        setError(err.message);
      }
    } finally {
      if (!ignore) {
        setLoading(false);
      }
    }
  };

  loadMovies();

  return () => {
    ignore = true;
  };
}, []);

  const handleSaveMovie = async (movieData) => {
    try {
      const isEditing = Boolean(editingMovie);

      const url = isEditing
  ? `${API_BASE_URL}/api/movies/${editingMovie._id}`
  : `${API_BASE_URL}/api/movies`;

      const response = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(movieData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to save movie');
      }

      await fetchMovies();
      setShowForm(false);
      setEditingMovie(null);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEditMovie = (movie) => {
    setEditingMovie(movie);
    setShowForm(true);
  };

  const handleDeleteMovie = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this movie?'
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/movies/${id}`,
        {
          method: 'DELETE',
          credentials: 'include',
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete movie');
      }

      setMovies((currentMovies) =>
        currentMovies.filter((movie) => movie._id !== id)
      );
    } catch (err) {
      alert(err.message);
    }
  };

  const genres = [
    'All',
    ...new Set(movies.map((movie) => movie.genre)),
  ].sort();

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesGenre =
      selectedGenre === 'All' || movie.genre === selectedGenre;

    return matchesSearch && matchesGenre;
  });

  const sortedMovies = [...filteredMovies].sort((a, b) => {
    if (sortOrder === 'rating-high') return b.rating - a.rating;
    if (sortOrder === 'rating-low') return a.rating - b.rating;
    if (sortOrder === 'title-asc') return a.title.localeCompare(b.title);
    if (sortOrder === 'title-desc') return b.title.localeCompare(a.title);
    if (sortOrder === 'year-new') return b.year - a.year;
    if (sortOrder === 'year-old') return a.year - b.year;
    return 0;
  });

  return (
    <>
      {loading ? (
        <p>Loading movies...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
       

{user && !showForm && (
  <button
    onClick={() => {
      setEditingMovie(null);
      setShowForm(true);
    }}
  >
    Add Movie
  </button>
)}

          {showForm ? (
            <MovieForm
              key={editingMovie?._id || 'new'}
              initialMovie={editingMovie || {}}
              onSubmit={handleSaveMovie}
              onCancel={() => {
                setShowForm(false);
                setEditingMovie(null);
              }}
            />
          ) : (
            <>
              <FilterControls
                genres={genres}
                selectedGenre={selectedGenre}
                onGenreChange={setSelectedGenre}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                sortOrder={sortOrder}
                onSortChange={setSortOrder}
              />

              <MovieList
                movies={sortedMovies}
                user={user}
                onEdit={handleEditMovie}
                onDelete={handleDeleteMovie}
              />
            </>
          )}
        </>
      )}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div>
          <Header />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

import { useEffect, useState } from 'react'
import { apiRequest } from '../api'
import { useAuth } from '../AuthContext'
import MovieList from '../components/MovieList'
import FilterControls from '../components/FilterControls'
import MovieForm from '../components/MovieForm'

function Home() {
  const { user } = useAuth()

  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [sortOrder, setSortOrder] = useState('default')

  const [showForm, setShowForm] = useState(false)
  const [editingMovie, setEditingMovie] = useState(null)
  const [notice, setNotice] = useState({ type: '', text: '' })

  useEffect(() => {
    apiRequest('/api/movies')
      .then((data) => setMovies(Array.isArray(data) ? data : data.movies || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [reloadKey])

  const showNotice = (type, text) => {
    setNotice({ type, text })
    setTimeout(() => setNotice({ type: '', text: '' }), 3000)
  }

  const handleRetry = () => {
    setError('')
    setLoading(true)
    setReloadKey((key) => key + 1)
  }

  const openAddForm = () => {
    setEditingMovie(null)
    setShowForm(true)
  }

  const openEditForm = (movie) => {
    setEditingMovie(movie)
    setShowForm(true)
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingMovie(null)
  }

  const handleSave = async (movieData) => {
    try {
      if (editingMovie) {
        await apiRequest(`/api/movies/${editingMovie._id}`, {
          method: 'PUT',
          body: movieData,
        })
        showNotice('success', 'Movie updated successfully.')
      } else {
        await apiRequest('/api/movies', { method: 'POST', body: movieData })
        showNotice('success', 'Movie added successfully.')
      }
      closeForm()
      setReloadKey((key) => key + 1)
    } catch (err) {
      showNotice('error', err.message)
    }
  }

  const handleDelete = async (movie) => {
    if (!window.confirm(`Delete "${movie.title}"?`)) return

    try {
      await apiRequest(`/api/movies/${movie._id}`, { method: 'DELETE' })
      showNotice('success', 'Movie deleted.')
      setReloadKey((key) => key + 1)
    } catch (err) {
      showNotice('error', err.message)
    }
  }

  const genres = ['All', ...new Set(movies.map((movie) => movie.genre))].sort()

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
    const matchesGenre =
      selectedGenre === 'All' || movie.genre === selectedGenre
    return matchesSearch && matchesGenre
  })

  const sortedMovies = [...filteredMovies].sort((a, b) => {
    if (sortOrder === 'rating-high') return b.rating - a.rating
    if (sortOrder === 'rating-low') return a.rating - b.rating
    if (sortOrder === 'title-asc') return a.title.localeCompare(b.title)
    if (sortOrder === 'title-desc') return b.title.localeCompare(a.title)
    if (sortOrder === 'year-new') return b.year - a.year
    if (sortOrder === 'year-old') return a.year - b.year
    return 0
  })

  let content
  if (loading) {
    content = <p className="status-message">Loading movies...</p>
  } else if (error) {
    content = (
      <div className="status-message error">
        <p>Could not load movies: {error}</p>
        <button type="button" onClick={handleRetry}>Try again</button>
      </div>
    )
  } else if (movies.length === 0) {
    content = (
      <p className="status-message">
        No movies yet.{user ? ' Add the first one!' : ''}
      </p>
    )
  } else {
    content = (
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

        {sortedMovies.length === 0 ? (
          <p className="status-message">No movies match your search.</p>
        ) : (
          <MovieList
            movies={sortedMovies}
            currentUser={user}
            onEdit={openEditForm}
            onDelete={handleDelete}
          />
        )}
      </>
    )
  }

  return (
    <>
      {notice.text && (
        <p className={`status-message ${notice.type}`}>{notice.text}</p>
      )}

      {user && !showForm && (
        <div className="toolbar">
          <button type="button" onClick={openAddForm}>+ Add Movie</button>
        </div>
      )}

      {showForm && (
        <MovieForm
          key={editingMovie?._id || 'new'}
          initialMovie={editingMovie || {}}
          onSubmit={handleSave}
          onCancel={closeForm}
        />
      )}

      {content}
    </>
  )
}

export default Home
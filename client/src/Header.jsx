
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <header>
      <h1>Movie App</h1>

      <nav>
        <ul>
          <li>
            <Link to="/">Movies</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>

          {user ? (
            <>
              <li>
                <span>Welcome, {user.username}</span>
              </li>

              <li>
                <button type="button" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login">Login</Link>
              </li>

              <li>
                <Link to="/register">Register</Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Header;

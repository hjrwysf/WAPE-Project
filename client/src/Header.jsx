import { Link } from 'react-router-dom';
import { useAuth } from './AuthContext';

function Header() {
  const { user, logout } = useAuth();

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
              <li>Hi, {user.username}</li>
              <li>
                <button type="button" onClick={logout}>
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
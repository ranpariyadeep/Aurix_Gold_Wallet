import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Navbar.css';

export const Navbar = () => {
  const navigate = useNavigate();
  const { user, token, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand" onClick={() => navigate('/')}>
          <h1 className="navbar-title">✦ Aurix</h1>
          <p className="navbar-subtitle">Gold Wallet</p>
        </div>

        <div className="navbar-center">
          <p className="navbar-status">Live Trading</p>
        </div>

        {!token && (
          <div className="navbar-end">
            <button className="btn btn-primary btn-sm" onClick={() => navigate('/login')}>
              Sign In
            </button>
          </div>
        )}

        {token && user && (
          <div className="navbar-end">
            <div className="user-info">
              <span className="user-name">{user.firstName} {user.lastName}</span>
              <span className="user-email">{user.email}</span>
            </div>
            <button className="btn btn-ghost-dark btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

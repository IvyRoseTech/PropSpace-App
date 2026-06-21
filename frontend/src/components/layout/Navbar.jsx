import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import Button from '../ui/Button';

const navLinkClass = ({ isActive }) =>
  `text-sm uppercase tracking-wider transition-colors ${
    isActive ? 'text-clay' : 'text-ink hover:text-clay'
  }`;

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="border-b border-line bg-paper sticky top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-semibold text-ink">PropSpace</span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:inline">
            listings registry
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          <NavLink to="/" className={navLinkClass} end>
            Browse
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/my-listings" className={navLinkClass}>
              My Listings
            </NavLink>
          )}
          {isAuthenticated && (
            <NavLink to="/listings/new" className={navLinkClass}>
              New Listing
            </NavLink>
          )}
          {isAuthenticated && (
            <NavLink to="/account" className={navLinkClass}>
              Account
            </NavLink>
          )}

          {isAuthenticated ? (
            <div className="flex items-center gap-3 border-l border-line pl-6">
              <span className="hidden font-mono text-xs text-muted sm:inline">
                {user?.username}
              </span>
              <Button variant="ghost" onClick={handleLogout}>
                Log out
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-3 border-l border-line pl-6">
              <NavLink to="/login" className={navLinkClass}>
                Log in
              </NavLink>
              <Button variant="primary" onClick={() => navigate('/register')}>
                Sign up
              </Button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export const Header = () => {
  const { isAuthenticated, user, logout } = useAuthStore();

  return (
    <header style={{
      backgroundColor: 'var(--bg-primary)',
      borderBottom: '1px solid var(--border-color)',
      padding: '12px 0',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: 'var(--shadow-sm)'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <Link to="/" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px', 
            textDecoration: 'none',
            color: 'var(--primary-blue)',
            fontWeight: 600,
            fontSize: '20px'
          }}>
            <div style={{
              width: '32px',
              height: '32px',
              backgroundColor: 'var(--primary-blue)',
              borderRadius: '3px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>
              T
            </div>
            Task Manager
          </Link>

          {isAuthenticated && (
            <nav style={{ display: 'flex', gap: '24px' }}>
              <Link to="/dashboard" style={{ 
                textDecoration: 'none', 
                color: 'var(--text-secondary)',
                fontSize: '14px',
                fontWeight: 500
              }}>
                Dashboard
              </Link>
              <Link to="/workspaces" style={{ 
                textDecoration: 'none', 
                color: 'var(--text-secondary)',
                fontSize: '14px',
                fontWeight: 500
              }}>
                Workspaces
              </Link>
              <Link to="/projects" style={{ 
                textDecoration: 'none', 
                color: 'var(--text-secondary)',
                fontSize: '14px',
                fontWeight: 500
              }}>
                Projects
              </Link>
            </nav>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {isAuthenticated ? (
            <>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                color: 'var(--text-secondary)',
                fontSize: '14px'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-blue)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 600,
                  fontSize: '14px'
                }}>
                  {user?.firstName?.[0] || user?.email[0].toUpperCase()}
                </div>
                <span>{user?.firstName || user?.email}</span>
              </div>
              <button 
                onClick={logout}
                className="btn btn-secondary"
                style={{ fontSize: '14px' }}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary" style={{ fontSize: '14px' }}>
                Sign in
              </Link>
              <Link to="/register" className="btn btn-primary" style={{ fontSize: '14px' }}>
                Get it free
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};


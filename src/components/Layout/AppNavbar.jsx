import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, FileText, Megaphone, Home, User } from 'lucide-react';

export default function AppNavbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const navLinkStyle = (path) => ({
    color: isActive(path) ? '#02C1D3' : 'rgba(255,255,255,0.8)',
    textDecoration: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    fontWeight: isActive(path) ? 600 : 400,
    fontSize: '0.9rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    transition: 'all 0.2s ease',
    backgroundColor: isActive(path) ? 'rgba(2, 193, 211, 0.15)' : 'transparent',
  });

  return (
    <Navbar
      expand="lg"
      sticky="top"
      style={{
        backgroundColor: '#124F54',
        padding: '0.75rem 0',
        boxShadow: '0 2px 8px rgba(18, 79, 84, 0.15)',
      }}
    >
      <Container>
        <Navbar.Brand
          as={Link}
          to="/"
          style={{
            color: '#fff',
            fontWeight: 700,
            fontSize: '1.4rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            textDecoration: 'none',
          }}
        >
          ShareNet
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="main-navbar"
          style={{ borderColor: 'rgba(255,255,255,0.3)' }}
        >
          <span className="navbar-toggler-icon" />
        </Navbar.Toggle>

        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto gap-1">
            <Nav.Link as={Link} to="/" style={navLinkStyle('/')}>
              <Home size={16} />
              Ana Sayfa
            </Nav.Link>
            <Nav.Link as={Link} to="/notlarim" style={navLinkStyle('/notlarim')}>
              <FileText size={16} />
              Notlarım
            </Nav.Link>
            <Nav.Link as={Link} to="/ilanlarim" style={navLinkStyle('/ilanlarim')}>
              <Megaphone size={16} />
              İlanlarım
            </Nav.Link>
          </Nav>

          <Nav className="align-items-lg-center gap-2">
            <div
              className="d-flex align-items-center gap-2 px-3 py-1 rounded-3"
              style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff' }}
            >
              <User size={16} />
              <span style={{ fontSize: '0.9rem' }}>
                {user?.firstName} {user?.lastName}
              </span>
            </div>
            <Button
              variant=""
              onClick={logout}
              className="d-flex align-items-center gap-2 border-0"
              style={{
                color: 'rgba(255,255,255,0.7)',
                fontSize: '0.85rem',
                padding: '0.4rem 0.8rem',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
            >
              <LogOut size={16} />
              Çıkış
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

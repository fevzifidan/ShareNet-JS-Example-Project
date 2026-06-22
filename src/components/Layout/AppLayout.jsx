import { Outlet } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import AppNavbar from './AppNavbar';

export default function AppLayout() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#EEFAFB' }}>
      <AppNavbar />
      <Container className="py-4">
        <Outlet />
      </Container>
    </div>
  );
}

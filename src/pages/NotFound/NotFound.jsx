import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Home, AlertCircle } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center text-center"
      style={{ minHeight: '60vh' }}
    >
      <div
        className="d-flex align-items-center justify-content-center rounded-4 mb-4"
        style={{
          width: 100,
          height: 100,
          backgroundColor: '#E8F3F4',
          color: '#124F54',
        }}
      >
        <AlertCircle size={48} />
      </div>
      <h2 className="fw-bold mb-2" style={{ color: '#124F54' }}>
        404 - Sayfa Bulunamadı
      </h2>
      <p style={{ color: '#6B8A8E', fontSize: '1rem', maxWidth: '400px' }}>
        Aradığınız sayfa mevcut değil veya taşınmış olabilir.
      </p>
      <Button
        onClick={() => navigate('/')}
        className="d-flex align-items-center gap-2 border-0 mt-2"
        style={{
          backgroundColor: '#124F54',
          color: '#fff',
          borderRadius: '10px',
          padding: '0.6rem 1.5rem',
          fontSize: '0.9rem',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#0D3A3E')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#124F54')}
      >
        <Home size={18} />
        Ana Sayfaya Dön
      </Button>
    </div>
  );
}

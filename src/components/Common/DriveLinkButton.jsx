import { Button } from 'react-bootstrap';
import { ExternalLink } from 'lucide-react';

export default function DriveLinkButton({ driveLink, variant = 'accent' }) {
  if (!driveLink) return null;

  const handleClick = () => {
    window.open(driveLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <Button
      variant=""
      onClick={handleClick}
      className="d-inline-flex align-items-center gap-2 border-0 fw-medium"
      style={{
        backgroundColor: '#02C1D3',
        color: '#fff',
        padding: '0.5rem 1rem',
        borderRadius: '8px',
        fontSize: '0.875rem',
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#019EAD';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = '#02C1D3';
      }}
    >
      <ExternalLink size="14" />
      Drive'da Aç
    </Button>
  );
}

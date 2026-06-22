import { Card } from 'react-bootstrap';

export default function StatCard({ icon: Icon, value, label, accentColor = '#02C1D3' }) {
  return (
    <Card className="border-0 shadow-sm rounded-3 h-100">
      <Card.Body className="d-flex align-items-center gap-3 p-3">
        <div
          className="d-flex align-items-center justify-content-center rounded-3"
          style={{
            width: 48,
            height: 48,
            backgroundColor: accentColor + '20',
            color: accentColor,
            flexShrink: 0,
          }}
        >
          {Icon && <Icon size={22} />}
        </div>
        <div>
          <div className="fw-bold fs-4" style={{ color: '#124F54' }}>
            {value}
          </div>
          <div className="small" style={{ color: '#6B8A8E' }}>
            {label}
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

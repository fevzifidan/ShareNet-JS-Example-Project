import { Card, Button } from 'react-bootstrap';
import { Pencil, Trash2, Calendar, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import CategoryBadge from './CategoryBadge';
import DriveLinkButton from './DriveLinkButton';

export default function ShareCard({
  item,
  type = 'note',
  isOwner = false,
  onDelete,
}) {
  const navigate = useNavigate();

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const truncateText = (text, maxLen = 120) => {
    if (!text) return '';
    if (text.length <= maxLen) return text;
    return text.substring(0, maxLen) + '...';
  };

  const handleEdit = () => {
    if (type === 'note') {
      navigate(`/not-duzenle/${item.id}`);
    } else {
      navigate(`/ilan-duzenle/${item.id}`);
    }
  };

  return (
    <Card className="border-0 shadow-sm rounded-3 h-100" style={{ transition: 'all 0.2s ease' }}>
      <Card.Body className="d-flex flex-column p-3">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <CategoryBadge category={item.category} />
          <div className="d-flex align-items-center gap-2" style={{ fontSize: '0.8rem', color: '#6B8A8E' }}>
            <Calendar size={12} />
            {formatDate(item.createdAt)}
          </div>
        </div>

        <Card.Title
          className="mb-2"
          style={{
            color: '#124F54',
            fontSize: '1.05rem',
            fontWeight: 600,
            lineHeight: 1.3,
          }}
        >
          {item.title}
        </Card.Title>

        <Card.Text
          className="mb-2 flex-grow-1"
          style={{ color: '#2D4A4D', fontSize: '0.88rem', lineHeight: 1.5 }}
        >
          {type === 'note'
            ? truncateText(item.description, 120)
            : truncateText(item.description, 100)}
        </Card.Text>

        {item.user && (
          <div className="d-flex align-items-center gap-1 mb-2" style={{ fontSize: '0.8rem', color: '#6B8A8E' }}>
            <User size={12} />
            {item.user.firstName} {item.user.lastName}
          </div>
        )}

        {type === 'ad' && item.contactInfo && (
          <div className="mb-2 p-2 rounded-2" style={{ backgroundColor: '#E8F3F4', fontSize: '0.8rem', color: '#124F54' }}>
            <strong>İletişim:</strong> {item.contactInfo}
          </div>
        )}

        <div className="d-flex justify-content-between align-items-center mt-auto pt-2">
          {type === 'note' ? (
            <DriveLinkButton driveLink={item.driveLink} />
          ) : (
            <span />
          )}

          {isOwner && (
            <div className="d-flex gap-1">
              <Button
                variant=""
                size="sm"
                onClick={handleEdit}
                className="d-flex align-items-center gap-1 border-0"
                style={{
                  color: '#124F54',
                  backgroundColor: 'transparent',
                  padding: '0.3rem 0.6rem',
                  fontSize: '0.8rem',
                  borderRadius: '6px',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#E8F3F4')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                <Pencil size={14} />
                Düzenle
              </Button>
              <Button
                variant=""
                size="sm"
                onClick={() => onDelete?.(item.id)}
                className="d-flex align-items-center gap-1 border-0"
                style={{
                  color: '#dc3545',
                  backgroundColor: 'transparent',
                  padding: '0.3rem 0.6rem',
                  fontSize: '0.8rem',
                  borderRadius: '6px',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#fce4e4')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                <Trash2 size={14} />
              </Button>
            </div>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}

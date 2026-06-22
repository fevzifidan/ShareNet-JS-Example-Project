import { useState, useEffect } from 'react';
import { Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import apiService from '../../services/api.js';
import notificationService from '../../services/notification';
import ShareCard from '../../components/Common/ShareCard';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import NoData from '../../components/Common/NoData';
import { Plus, FileText } from 'lucide-react';

export default function MyNotes() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const response = await apiService.get(`/notes/my/${user.id}`);
      setNotes(response?.data || response || []);
    } catch (err) {
      notificationService.error('Notlar yüklenirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [user.id]);

  const handleDelete = async (noteId) => {
    try {
      const response = await apiService.delete(`/notes/${noteId}`);
      if (response?.message || response?.data?.message) {
        notificationService.success('Not başarıyla silindi.');
      }
      setNotes((prev) => prev.filter((n) => n.id !== noteId));
    } catch (err) {
      notificationService.error('Not silinirken bir hata oluştu.');
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-2">
          <FileText size={24} color="#124F54" />
          <h4 className="fw-bold mb-0" style={{ color: '#124F54' }}>
            Notlarım
          </h4>
        </div>
        <Button
          onClick={() => navigate('/not-ekle')}
          className="d-flex align-items-center gap-2 border-0 fw-medium"
          style={{
            backgroundColor: '#124F54',
            color: '#fff',
            borderRadius: '10px',
            padding: '0.5rem 1.2rem',
            fontSize: '0.9rem',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#0D3A3E')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#124F54')}
        >
          <Plus size={18} />
          Yeni Not Ekle
        </Button>
      </div>

      {notes.length > 0 ? (
        <Row className="g-3">
          {notes.map((note) => (
            <Col key={note.id} xs={12} sm={6} lg={4}>
              <ShareCard item={note} type="note" isOwner onDelete={handleDelete} />
            </Col>
          ))}
        </Row>
      ) : (
        <NoData message="Henüz hiç not paylaşmadın." />
      )}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import apiService from '../../services/api.js';
import notificationService from '../../services/notification';
import ShareCard from '../../components/Common/ShareCard';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import NoData from '../../components/Common/NoData';
import { Plus, Megaphone } from 'lucide-react';

export default function MyAds() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAds = async () => {
    setLoading(true);
    try {
      const response = await apiService.get(`/ads/my/${user.id}`);
      setAds(response?.data || response || []);
    } catch (err) {
      notificationService.error('İlanlar yüklenirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAds();
  }, [user.id]);

  const handleDelete = async (adId) => {
    try {
      const response = await apiService.delete(`/ads/${adId}`);
      if (response?.message || response?.data?.message) {
        notificationService.success('İlan başarıyla silindi.');
      }
      setAds((prev) => prev.filter((a) => a.id !== adId));
    } catch (err) {
      notificationService.error('İlan silinirken bir hata oluştu.');
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-2">
          <Megaphone size={24} color="#124F54" />
          <h4 className="fw-bold mb-0" style={{ color: '#124F54' }}>
            İlanlarım
          </h4>
        </div>
        <Button
          onClick={() => navigate('/ilan-ekle')}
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
          Yeni İlan Ekle
        </Button>
      </div>

      {ads.length > 0 ? (
        <Row className="g-3">
          {ads.map((ad) => (
            <Col key={ad.id} xs={12} sm={6} lg={4}>
              <ShareCard item={ad} type="ad" isOwner onDelete={handleDelete} />
            </Col>
          ))}
        </Row>
      ) : (
        <NoData message="Henüz hiç ilan paylaşmadın." />
      )}
    </div>
  );
}

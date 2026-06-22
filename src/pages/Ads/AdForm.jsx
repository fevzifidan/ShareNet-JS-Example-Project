import { useState, useEffect } from 'react';
import { Card, Form, Button, Row, Col } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import apiService from '../../services/api.js';
import notificationService from '../../services/notification';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import { Save, ArrowLeft, Megaphone, Phone } from 'lucide-react';

export default function AdForm() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    contactInfo: '',
    categoryId: '',
  });
  const [categories, setCategories] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const catResponse = await apiService.get('/categories/');
        setCategories(catResponse?.data || catResponse || []);

        if (isEditing) {
          const adResponse = await apiService.get(`/ads/${id}`);
          const adData = adResponse?.data || adResponse;
          if (adData) {
            setFormData({
              title: adData.title || '',
              description: adData.description || '',
              contactInfo: adData.contactInfo || '',
              categoryId: adData.categoryId?.toString() || '',
            });
          } else {
            notificationService.error('İlan bulunamadı.');
            navigate('/ilanlarim');
          }
        }
      } catch (err) {
        notificationService.error('Veriler yüklenirken bir hata oluştu.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, isEditing, navigate]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.contactInfo) {
      notificationService.warning('Başlık ve iletişim bilgisi zorunludur.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        categoryId: formData.categoryId ? Number(formData.categoryId) : null,
        userId: user.id,
      };

      if (isEditing) {
        await apiService.put(`/ads/${id}`, payload);
        notificationService.success('İlan başarıyla güncellendi.');
      } else {
        await apiService.post('/ads/', payload);
        notificationService.success('İlan başarıyla yayınlandı.');
      }
      navigate('/ilanlarim');
    } catch (err) {
      const message = err?.message || 'Bir hata oluştu.';
      notificationService.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <Row className="justify-content-center">
      <Col xs={12} md={8} lg={6}>
        <Button
          variant=""
          onClick={() => navigate('/ilanlarim')}
          className="d-flex align-items-center gap-2 mb-3 border-0"
          style={{ color: '#124F54', backgroundColor: 'transparent', padding: '0.25rem 0.5rem' }}
        >
          <ArrowLeft size={18} />
          İlanlarıma Dön
        </Button>

        <Card className="border-0 shadow-sm rounded-4">
          <Card.Body className="p-4">
            <div className="d-flex align-items-center gap-2 mb-4">
              <div
                className="d-flex align-items-center justify-content-center rounded-3"
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: '#E0F9FC',
                  color: '#02C1D3',
                }}
              >
                <Megaphone size={20} />
              </div>
              <div>
                <h5 className="fw-bold mb-0" style={{ color: '#124F54' }}>
                  {isEditing ? 'İlanı Düzenle' : 'Yeni İlan Oluştur'}
                </h5>
                <small style={{ color: '#6B8A8E' }}>
                  {isEditing ? 'İlanını güncelle' : 'Duyuru veya ilanını arkadaşlarınla paylaş'}
                </small>
              </div>
            </div>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="small fw-medium" style={{ color: '#124F54' }}>
                  Başlık
                </Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  placeholder="Örn: Yazılım Stajyeri Aranıyor"
                  value={formData.title}
                  onChange={handleChange}
                  disabled={submitting}
                  style={{
                    borderColor: '#C5D8DA',
                    borderRadius: '10px',
                    padding: '0.65rem 1rem',
                    fontSize: '0.9rem',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#02C1D3';
                    e.target.style.boxShadow = '0 0 0 0.2rem rgba(2, 193, 211, 0.15)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#C5D8DA';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="small fw-medium" style={{ color: '#124F54' }}>
                  Kategori
                </Form.Label>
                <Form.Select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleChange}
                  disabled={submitting}
                  style={{
                    borderColor: '#C5D8DA',
                    borderRadius: '10px',
                    padding: '0.65rem 1rem',
                    fontSize: '0.9rem',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#02C1D3';
                    e.target.style.boxShadow = '0 0 0 0.2rem rgba(2, 193, 211, 0.15)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#C5D8DA';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <option value="">Kategori seçin</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="small fw-medium" style={{ color: '#124F54' }}>
                  Açıklama
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="description"
                  placeholder="İlanınız hakkında detaylı bilgi..."
                  value={formData.description}
                  onChange={handleChange}
                  disabled={submitting}
                  style={{
                    borderColor: '#C5D8DA',
                    borderRadius: '10px',
                    padding: '0.65rem 1rem',
                    fontSize: '0.9rem',
                    resize: 'vertical',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#02C1D3';
                    e.target.style.boxShadow = '0 0 0 0.2rem rgba(2, 193, 211, 0.15)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#C5D8DA';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="small fw-medium" style={{ color: '#124F54' }}>
                  <div className="d-flex align-items-center gap-1">
                    <Phone size={14} />
                    İletişim Bilgisi
                  </div>
                </Form.Label>
                <Form.Control
                  type="text"
                  name="contactInfo"
                  placeholder="E-posta, telefon veya sosyal medya"
                  value={formData.contactInfo}
                  onChange={handleChange}
                  disabled={submitting}
                  style={{
                    borderColor: '#C5D8DA',
                    borderRadius: '10px',
                    padding: '0.65rem 1rem',
                    fontSize: '0.9rem',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#02C1D3';
                    e.target.style.boxShadow = '0 0 0 0.2rem rgba(2, 193, 211, 0.15)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#C5D8DA';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </Form.Group>

              <div className="d-flex gap-2">
                <Button
                  type="button"
                  variant=""
                  onClick={() => navigate('/ilanlarim')}
                  className="flex-fill border-0"
                  style={{
                    backgroundColor: '#E8F3F4',
                    color: '#124F54',
                    borderRadius: '10px',
                    padding: '0.65rem',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                  }}
                >
                  İptal
                </Button>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="flex-fill border-0 d-flex align-items-center justify-content-center gap-2"
                  style={{
                    backgroundColor: '#124F54',
                    color: '#fff',
                    borderRadius: '10px',
                    padding: '0.65rem',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    if (!submitting) e.currentTarget.style.backgroundColor = '#0D3A3E';
                  }}
                  onMouseLeave={(e) => {
                    if (!submitting) e.currentTarget.style.backgroundColor = '#124F54';
                  }}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status" />
                      Kaydediliyor...
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      {isEditing ? 'Güncelle' : 'Yayınla'}
                    </>
                  )}
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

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
    driveLink: '',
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
          const adResponse = await apiService.get(`/notes/${id}`);
          const adData = adResponse?.data || adResponse;
          if (adData) {
            setFormData({
              title: adData.title || '',
              description: adData.description || '',
              driveLink: adData.driveLink || '',
              categoryId: adData.categoryId?.toString() || '',
            });
          } else {
            notificationService.error('Not bulunamadı.');
            navigate('/notlarim');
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
    if (!formData.title || !formData.driveLink) {
      notificationService.warning('Başlık ve drive bağlantısı zorunludur.');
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
        await apiService.put(`/notes/${id}`, payload);
        notificationService.success('Not başarıyla güncellendi.');
      } else {
        await apiService.post('/notes/', payload);
        notificationService.success('Not başarıyla oluşturuldu.');
      }
      navigate('/notlarim');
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
          onClick={() => navigate('/notlarim')}
          className="d-flex align-items-center gap-2 mb-3 border-0"
          style={{ color: '#124F54', backgroundColor: 'transparent', padding: '0.25rem 0.5rem' }}
        >
          <ArrowLeft size={18} />
          Notlarıma Dön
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
                  {isEditing ? 'Notu Düzenle' : 'Yeni Not Oluştur'}
                </h5>
                <small style={{ color: '#6B8A8E' }}>
                  {isEditing ? 'Notunu güncelle' : 'Duyuru veya notunu arkadaşlarınla paylaş'}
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
                    Drive Linki
                  </div>
                </Form.Label>
                <Form.Control
                  type="text"
                  name="driveLink"
                  placeholder="Drive linki"
                  value={formData.driveLink}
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
                  onClick={() => navigate('/notlarim')}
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

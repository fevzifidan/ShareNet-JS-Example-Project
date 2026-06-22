import { useState } from 'react';
import { Card, Form, Button, Container, Row, Col } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import notificationService from '../../services/notification';
import { LogIn, Eye, EyeOff, Mail, Lock, Satellite } from 'lucide-react';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      notificationService.warning('Lütfen tüm alanları doldurun.');
      return;
    }
    setSubmitting(true);
    try {
      await login({ email: formData.email, password: formData.password });
      notificationService.success('Başarıyla giriş yaptınız!');
      navigate(from, { replace: true });
    } catch (err) {
      const message = err?.message || 'Giriş yapılırken bir hata oluştu.';
      notificationService.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#EEFAFB',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col xs={11} sm={9} md={6} lg={4}>
            <Card className="border-0 shadow-lg rounded-4">
              <Card.Body className="p-4">
                <div className="text-center mb-4">
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
                    style={{
                      width: 56,
                      height: 56,
                      backgroundColor: '#124F54',
                    }}
                  >
                    <Satellite size={24} color="#E8F3F4" />
                  </div>
                  <h4 className="fw-bold mb-1" style={{ color: '#124F54' }}>
                    ShareNet'e Hoş Geldin
                  </h4>
                  <p style={{ color: '#6B8A8E', fontSize: '0.9rem' }}>
                    Hesabına giriş yap
                  </p>
                </div>

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-medium" style={{ color: '#124F54' }}>
                      E-posta
                    </Form.Label>
                    <div className="position-relative">
                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="ornek@universite.edu.tr"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={submitting}
                        className="ps-5"
                        style={{
                          borderColor: '#C5D8DA',
                          borderRadius: '10px',
                          padding: '0.7rem 1rem 0.7rem 2.5rem',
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
                      <Mail
                        size={18}
                        className="position-absolute top-50 translate-middle-y"
                        style={{ left: '14px', color: '#6B8A8E', pointerEvents: 'none' }}
                      />
                    </div>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="small fw-medium" style={{ color: '#124F54' }}>
                      Şifre
                    </Form.Label>
                    <div className="position-relative">
                      <Form.Control
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={handleChange}
                        disabled={submitting}
                        className="ps-5 pe-5"
                        style={{
                          borderColor: '#C5D8DA',
                          borderRadius: '10px',
                          padding: '0.7rem 2.8rem 0.7rem 2.5rem',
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
                      <Lock
                        size={18}
                        className="position-absolute top-50 translate-middle-y"
                        style={{ left: '14px', color: '#6B8A8E', pointerEvents: 'none' }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="position-absolute top-50 translate-middle-y border-0 bg-transparent"
                        style={{ right: '10px', color: '#6B8A8E', padding: '4px' }}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </Form.Group>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-100 border-0 fw-medium py-2 mb-3"
                    style={{
                      backgroundColor: '#124F54',
                      color: '#fff',
                      borderRadius: '10px',
                      fontSize: '0.95rem',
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
                        <span className="spinner-border spinner-border-sm me-2" role="status" />
                        Giriş yapılıyor...
                      </>
                    ) : (
                      <>
                        <LogIn size={18} className="me-2" />
                        Giriş Yap
                      </>
                    )}
                  </Button>
                </Form>

                <div className="text-center">
                  <span style={{ color: '#6B8A8E', fontSize: '0.88rem' }}>
                    Henüz hesabın yok mu?{' '}
                  </span>
                  <Link
                    to="/register"
                    style={{
                      color: '#02C1D3',
                      textDecoration: 'none',
                      fontWeight: 500,
                      fontSize: '0.88rem',
                    }}
                  >
                    Kaydol
                  </Link>
                </div>

                <div
                  className="mt-3 p-2 rounded-3 text-center"
                  style={{ backgroundColor: '#E8F3F4', fontSize: '0.78rem', color: '#124F54' }}
                >
                  <strong>Demo:</strong> demo@sharenet.com / Demo123!
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

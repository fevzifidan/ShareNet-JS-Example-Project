import { Spinner } from 'react-bootstrap';

export default function LoadingSpinner({ fullScreen = false, text = 'Yükleniyor...' }) {
  if (fullScreen) {
    return (
      <div
        className="d-flex flex-column justify-content-center align-items-center"
        style={{ minHeight: '100vh' }}
      >
        <Spinner animation="border" variant="secondary" role="status" />
        <span className="mt-3 text-secondary">{text}</span>
      </div>
    );
  }

  return (
    <div className="d-flex justify-content-center align-items-center py-5">
      <Spinner animation="border" variant="secondary" role="status" />
      <span className="ms-3 text-secondary">{text}</span>
    </div>
  );
}

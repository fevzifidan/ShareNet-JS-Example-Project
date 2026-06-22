import { FileX } from 'lucide-react';

export default function NoData({ message = 'Henüz veri bulunmuyor.', icon = true }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5 text-secondary">
      {icon && <FileX size={48} className="mb-3" />}
      <p className="mb-0 fs-5">{message}</p>
    </div>
  );
}

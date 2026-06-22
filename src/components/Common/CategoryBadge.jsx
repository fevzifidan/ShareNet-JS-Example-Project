import { Badge } from 'react-bootstrap';

export default function CategoryBadge({ category }) {
  if (!category) return null;

  const bgColor = category.color || '#6c757d';

  return (
    <Badge
      bg=""
      style={{
        backgroundColor: bgColor,
        color: '#fff',
        fontWeight: 500,
        fontSize: '0.75rem',
        padding: '0.35em 0.65em',
      }}
    >
      {category.name}
    </Badge>
  );
}

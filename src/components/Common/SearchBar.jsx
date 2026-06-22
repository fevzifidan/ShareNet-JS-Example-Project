import { Form, InputGroup } from 'react-bootstrap';
import { Search } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function SearchBar({ onSearch, placeholder = 'Notlar ve ilanlar arasında ara...', debounceMs = 400 }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch?.(value);
    }, debounceMs);
    return () => clearTimeout(timer);
  }, [value, debounceMs, onSearch]);

  return (
    <InputGroup style={{ maxWidth: '500px' }}>
      <InputGroup.Text
        className="border-end-0"
        style={{
          backgroundColor: '#fff',
          borderColor: '#C5D8DA',
          borderTopLeftRadius: '10px',
          borderBottomLeftRadius: '10px',
        }}
      >
        <Search size={18} color="#6B8A8E" />
      </InputGroup.Text>
      <Form.Control
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{
          borderColor: '#C5D8DA',
          borderLeft: 'none',
          borderTopRightRadius: '10px',
          borderBottomRightRadius: '10px',
          padding: '0.6rem 1rem',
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
    </InputGroup>
  );
}

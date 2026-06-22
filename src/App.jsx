import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AuthProvider } from './context/AuthContext';
import AppLayout from './components/Layout/AppLayout';
import ProtectedRoute from './components/Route/ProtectedRoute';
import GuestRoute from './components/Route/GuestRoute';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Home from './pages/Home/Home';
import MyNotes from './pages/Notes/MyNotes';
import NoteForm from './pages/Notes/NoteForm';
import MyAds from './pages/Ads/MyAds';
import AdForm from './pages/Ads/AdForm';
import NotFound from './pages/NotFound/NotFound';
import apiService from './services/api';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import './styles/global.css';
function AppContent() {
  const navigate = useNavigate();

  useEffect(() => {
    apiService.setNavigate(navigate);
  }, [navigate]);
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/notlarim" element={<MyNotes />} />
          <Route path="/not-ekle" element={<NoteForm />} />
          <Route path="/not-duzenle/:id" element={<NoteForm />} />
          <Route path="/ilanlarim" element={<MyAds />} />
          <Route path="/ilan-ekle" element={<AdForm />} />
          <Route path="/ilan-duzenle/:id" element={<AdForm />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              borderRadius: '10px',
              padding: '12px 16px',
              fontSize: '0.9rem',
            },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;


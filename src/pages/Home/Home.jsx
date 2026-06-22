import { useState, useEffect, useCallback } from 'react';
import { Row, Col } from 'react-bootstrap';
import apiService from '../../services/api.js';
import StatCard from '../../components/Common/StatCard';
import ShareCard from '../../components/Common/ShareCard';
import SearchBar from '../../components/Common/SearchBar';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import NoData from '../../components/Common/NoData';
import { FileText, Megaphone, Users, Share2 } from 'lucide-react';

export default function Home() {
  const [stats, setStats] = useState(null);
  const [randomNotes, setRandomNotes] = useState([]);
  const [randomAds, setRandomAds] = useState([]);
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [filteredAds, setFilteredAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [statsData, notesData, adsData] = await Promise.all([
          apiService.get('/stats/'),
          apiService.get('/notes/random?count=4'),
          apiService.get('/ads/random?count=4'),
        ]);
        setStats(statsData?.data || statsData);
        setRandomNotes(notesData?.data || notesData || []);
        setRandomAds(adsData?.data || adsData || []);
        setFilteredNotes(notesData?.data || notesData || []);
        setFilteredAds(adsData?.data || adsData || []);
      } catch (err) {
        setStats(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSearch = useCallback(
    (term) => {
      setSearchTerm(term);
      const lowerTerm = term.toLowerCase();

      if (!lowerTerm) {
        setFilteredNotes(randomNotes);
        setFilteredAds(randomAds);
        return;
      }

      setFilteredNotes(
        randomNotes.filter(
          (n) =>
            n.title.toLowerCase().includes(lowerTerm) ||
            n.description.toLowerCase().includes(lowerTerm) ||
            (n.category?.name || '').toLowerCase().includes(lowerTerm)
        )
      );
      setFilteredAds(
        randomAds.filter(
          (a) =>
            a.title.toLowerCase().includes(lowerTerm) ||
            a.description.toLowerCase().includes(lowerTerm) ||
            (a.category?.name || '').toLowerCase().includes(lowerTerm)
        )
      );
    },
    [randomNotes, randomAds]
  );

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <div>
      <div className="mb-4">
        <h4 className="fw-bold mb-1" style={{ color: '#124F54' }}>
          ShareNet'e Hoş Geldin!
        </h4>
        <p style={{ color: '#6B8A8E', fontSize: '0.9rem' }}>
          Üniversite öğrencilerinin not ve ilan paylaşım platformu
        </p>
      </div>

      <Row className="g-3 mb-4">
        <Col xs={6} md={3}>
          <StatCard
            icon={FileText}
            value={stats?.totalNotes || 0}
            label="Toplam Not"
            accentColor="#124F54"
          />
        </Col>
        <Col xs={6} md={3}>
          <StatCard
            icon={Megaphone}
            value={stats?.totalAds || 0}
            label="Aktif İlan"
            accentColor="#02C1D3"
          />
        </Col>
        <Col xs={6} md={3}>
          <StatCard
            icon={Share2}
            value={stats?.userTotalShares || 0}
            label="Senin Paylaşımların"
            accentColor="#124F54"
          />
        </Col>
        <Col xs={6} md={3}>
          <StatCard
            icon={Users}
            value={stats?.totalUsers || 0}
            label="Aktif Kullanıcı"
            accentColor="#02C1D3"
          />
        </Col>
      </Row>

      <div className="d-flex justify-content-center mb-4">
        <SearchBar onSearch={handleSearch} />
      </div>

      {searchTerm && (
        <div
          className="mb-3 px-3 py-2 rounded-3"
          style={{ backgroundColor: '#E0F9FC', color: '#124F54', fontSize: '0.9rem' }}
        >
          "<strong>{searchTerm}</strong>" için sonuçlar
        </div>
      )}

      <div className="mb-4">
        <div className="d-flex align-items-center gap-2 mb-3">
          <FileText size={20} color="#124F54" />
          <h5 className="fw-bold mb-0" style={{ color: '#124F54' }}>
            {searchTerm ? 'Not Sonuçları' : 'Öne Çıkan Notlar'}
          </h5>
        </div>
        {filteredNotes.length > 0 ? (
          <Row className="g-3">
            {filteredNotes.map((note) => (
              <Col key={note.id} xs={12} sm={6} lg={3}>
                <ShareCard item={note} type="note" />
              </Col>
            ))}
          </Row>
        ) : (
          <NoData message={searchTerm ? 'Aramanızla eşleşen not bulunamadı.' : 'Henüz not bulunmuyor.'} />
        )}
      </div>

      <div className="mb-4">
        <div className="d-flex align-items-center gap-2 mb-3">
          <Megaphone size={20} color="#124F54" />
          <h5 className="fw-bold mb-0" style={{ color: '#124F54' }}>
            {searchTerm ? 'İlan Sonuçları' : 'Öne Çıkan İlanlar'}
          </h5>
        </div>
        {filteredAds.length > 0 ? (
          <Row className="g-3">
            {filteredAds.map((ad) => (
              <Col key={ad.id} xs={12} sm={6} lg={3}>
                <ShareCard item={ad} type="ad" />
              </Col>
            ))}
          </Row>
        ) : (
          <NoData message={searchTerm ? 'Aramanızla eşleşen ilan bulunamadı.' : 'Henüz ilan bulunmuyor.'} />
        )}
      </div>
    </div>
  );
}

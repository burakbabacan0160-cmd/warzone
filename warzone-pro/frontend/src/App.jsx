import React, { useState, useEffect, useCallback, useRef } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { Target, ShieldAlert, Crosshair, Zap, BellRing, ShieldCheck, AlertTriangle, ExternalLink, RefreshCw, Info, Search, Volume2, VolumeX, Globe, Clock, Twitter, X } from 'lucide-react';
import { MOCK_NEWS as FALLBACK_NEWS, MOCK_EVENTS as FALLBACK_EVENTS } from './data';
import { fetchLatestNews } from './services/news';
import './index.css';

const API_BASE_URL = "http://127.0.0.1:8000/api";

// Helper to process news data
const processNewsData = (data) => {
  const addCategory = (list, category, Icon) => {
    return (list || []).map(item => ({
      ...item, category, Icon, timestamp: item.timestamp || (new Date().getTime() - Math.random() * 1000000)
    }));
  };

  return [
    ...addCategory(data.western, 'western', ShieldAlert),
    ...addCategory(data.eastern, 'eastern', Crosshair),
    ...addCategory(data.local, 'local', Zap),
    ...addCategory(data.twitter, 'twitter', Twitter)
  ].sort((a, b) => b.timestamp - a.timestamp);
};

function App() {
  // Initialize with fallback data IMMEDIATELY to prevent black screen
  const [newsFeed, setNewsFeed] = useState(() => processNewsData(FALLBACK_NEWS));
  const [hotspots, setHotspots] = useState(FALLBACK_EVENTS);
  const [loading, setLoading] = useState(false); 
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isSoundOn, setIsSoundOn] = useState(false);
  const [error, setError] = useState(null);
  
  // Modal state
  const [selectedNews, setSelectedNews] = useState(null);

  const prevNewsCount = useRef(0);

  const playNotification = useCallback(() => {
    if (isSoundOn) {
      const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
      audio.play().catch(() => {});
    }
  }, [isSoundOn]);

  const tensionLevel = hotspots.length * 20 > 100 ? 100 : hotspots.length * 20;

  const fetchData = useCallback(async (isInitial = false) => {
    if (isInitial) {
       // Do nothing if initial, we already have data. 
    } else {
       setIsRefreshing(true);
    }
    
    try {
      console.log("Fetching live data from RSS...");
      
      // Fetch Real Live News from RSS
      const liveNews = await fetchLatestNews();
      
      // Merge live news with pinned official reports (Fallback News)
      // We keep the manually verified "official" reports at the top or mixed in
      // Actually, let's mix them.
      
      // Process live news
      const processedLive = processNewsData(liveNews);
      
      // Process pinned news (fallback)
      // IMPORTANT: We also want to include the static twitter fallback from data.js
      // The fetchLatestNews might return empty twitter array if fetch fails, 
      // so we manually merge FALLBACK_NEWS.twitter into the processed set.
      
      const processedPinnedWestern = processNewsData({ western: FALLBACK_NEWS.western });
      const processedPinnedEastern = processNewsData({ eastern: FALLBACK_NEWS.eastern });
      const processedPinnedLocal = processNewsData({ local: FALLBACK_NEWS.local });
      const processedPinnedTwitter = processNewsData({ twitter: FALLBACK_NEWS.twitter });

      // Combine all
      const allNews = [
        ...processedLive, 
        ...processedPinnedWestern,
        ...processedPinnedEastern,
        ...processedPinnedLocal,
        ...processedPinnedTwitter
      ];
      
      const uniqueNews = Array.from(new Map(allNews.map(item => [item.text, item])).values());
      
      // Sort by timestamp descending
      uniqueNews.sort((a, b) => b.timestamp - a.timestamp);

      setNewsFeed(uniqueNews);
      
      if (uniqueNews.length > prevNewsCount.current && !isInitial) {
         playNotification();
      }
      prevNewsCount.current = uniqueNews.length;
      
      // For events, we still rely on static or backend, but let's keep static for now as RSS doesn't give geo-coordinates easily
      setHotspots(FALLBACK_EVENTS);
      
      setError(null);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [playNotification]);

  useEffect(() => {
    // Initial fetch in background, but UI is already ready
    fetchData(true);
    
    const interval = setInterval(() => {
      fetchData(false);
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchData]);

  const filteredFeed = newsFeed.filter(item => {
    const matchesFilter = filter === 'all' || item.category === filter;
    const matchesSearch = item.text.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         item.source.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const breakingNews = newsFeed.slice(0, 3);

  const renderVerificationBadge = (item) => {
    return (
      <div className="badge-container">
        {item.is_verified && (
          <div className="verify-badge verified">
             <ShieldCheck size={14} /> 
             %100 TEYİTLİ KANIT
          </div>
        )}
        {item.is_official && (
          <div className="verify-badge official">
             <Target size={14} /> 
             RESMİ KAYNAK
          </div>
        )}
        <span className="trust-score-badge">{item.trust_score} Puan</span>
      </div>
    );
  };

  if (loading) return (
    <div className="mobile-app-container loading-container">
      <div className="loader-content">
        <Target size={64} color="#ff3333" className="pulse-dot-large" />
        <p>İSTİHBARAT AĞI BAĞLANIYOR...</p>
      </div>
    </div>
  );

  return (
    <div className="mobile-app-container">
      {/* Modal Overlay */}
      {selectedNews && (
        <div className="news-modal-overlay">
          <div className="news-modal-content">
            <button className="modal-close-btn" onClick={() => setSelectedNews(null)}>
              <X size={24} />
            </button>
            <div className="modal-iframe-container">
              <iframe 
                src={selectedNews.source_url} 
                title="News Source" 
                className="news-iframe"
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
              />
            </div>
          </div>
        </div>
      )}

      <div className="world-clocks">
        <div className="clock-item"><Clock size={12} /> Washington: {new Date().toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit' })}</div>
        <div className="clock-item"><Clock size={12} /> Tel Aviv: {new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Jerusalem', hour: '2-digit', minute: '2-digit' })}</div>
        <div className="clock-item"><Clock size={12} /> Tehran: {new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit' })}</div>
      </div>

      <header className="mobile-header">
        <div className="logo-container">
          <Target size={24} color="#ff3333" />
          <h1 className="app-title">WAR-ZONE <span className="title-pro">PRO</span></h1>
        </div>
        <div className="header-actions">
          <button 
            className="sound-toggle" 
            onClick={() => setIsSoundOn(!isSoundOn)}
          >
            {isSoundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          <button 
            className={`refresh-btn ${isRefreshing ? 'spinning' : ''}`} 
            onClick={() => fetchData(false)}
            disabled={isRefreshing}
          >
            <RefreshCw size={18} />
          </button>
          <div className="live-badge">
            <div className="pulse-dot"></div> LIVE
          </div>
        </div>
      </header>

      <div className="breaking-news-ticker">
        <div className="ticker-label">FLAŞ</div>
        <div className="ticker-track">
          {breakingNews.map(news => (
            <span key={news.id} className="ticker-item">{news.text} • </span>
          ))}
          {breakingNews.map(news => (
            <span key={`${news.id}-clone`} className="ticker-item">{news.text} • </span>
          ))}
        </div>
      </div>

      {error && <div className="connection-error">{error}</div>}

      <section className="map-section">
        <MapContainer center={[25.0, 45.0]} zoom={4} className="map-container" zoomControl={false} attributionControl={false}>
          <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
          {hotspots.map(spot => (
            <CircleMarker 
              key={spot.id} center={spot.pos} radius={10}
              pathOptions={{ 
                fillColor: spot.type === 'conflict' ? '#ef4444' : '#f59e0b', 
                color: '#fff', 
                weight: 1,
                fillOpacity: 0.8 
              }}
            >
              <Popup className="custom-popup">
                <div className="popup-content">
                  <div className="popup-header">
                    <Info size={14} /> 
                    <span>{spot.type === 'conflict' ? 'SICAK ÇATIŞMA' : 'GERGİNLİK'}</span>
                  </div>
                  <p>{spot.desc}</p>
                  <div className="popup-status">
                    {spot.verified ? '✓ TEYİT EDİLDİ' : '! TEYİT BEKLENİYOR'}
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
        <div className="map-overlay-info">
          ORTA DOĞU OPERASYONEL GÖRÜNÜM
        </div>
        <div className="tension-meter">
          <div className="meter-label">GERİLİM ENDEKSİ</div>
          <div className="meter-bar">
            <div className="meter-fill" style={{ width: `${tensionLevel}%`, backgroundColor: tensionLevel > 70 ? '#ef4444' : tensionLevel > 40 ? '#f59e0b' : '#10b981' }}></div>
          </div>
          <div className="meter-value">%{tensionLevel} RISK</div>
        </div>
      </section>

      <section className="feed-section">
        <div className="feed-header">
          <div className="feed-title-row">
            <h2 className="feed-title"><BellRing size={20} color="#f8fafc" /> Doğrulanmış İstihbarat Ağı</h2>
            <span className="feed-count">{filteredFeed.length} Güncel Haber</span>
          </div>
          
          <div className="search-bar-container">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Haberlerde veya kaynaklarda ara..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="filter-tabs">
          <button className={`filter-tab ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>Tümü</button>
          <button className={`filter-tab ${filter === 'western' ? 'active' : ''}`} onClick={() => setFilter('western')}>Batı Bloğu</button>
          <button className={`filter-tab ${filter === 'eastern' ? 'active' : ''}`} onClick={() => setFilter('eastern')}>Doğu Bloğu</button>
          <button className={`filter-tab ${filter === 'local' ? 'active' : ''}`} onClick={() => setFilter('local')}>OSINT / Saha</button>
          <button className={`filter-tab ${filter === 'twitter' ? 'active' : ''}`} onClick={() => setFilter('twitter')}>X (Twitter)</button>
        </div>

        <div className="timeline">
          {filteredFeed.map(item => {
            const IconComponent = item.Icon;
            return (
              <article key={item.id} className={`news-card ${item.category} ${item.is_verified ? 'is-verified-card' : 'unverified-card'}`}>
                <div className="card-header">
                  <div className="source-info">
                     <IconComponent size={16} /> {item.source}
                  </div>
                  <div className="time-ago">{item.time}</div>
                </div>
                
                {renderVerificationBadge(item)}

                <div className="card-content">
                  {item.text}
                </div>
                
                <div className="card-footer">
                  <div className="evidence-panel">
                    <strong>Kanıt Türü:</strong> {item.evidence_type}
                  </div>
                  {item.source_url && (
                    <button 
                      onClick={() => setSelectedNews(item)}
                      className="source-link-btn"
                    >
                      Orijinal Kaynak (TR Çeviri) <ExternalLink size={14} />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default App;

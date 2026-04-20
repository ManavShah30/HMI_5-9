import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, Filter, MapPin, ZoomIn, ZoomOut, Navigation, X, ChevronRight, AlertTriangle, Bell } from 'lucide-react';
import { MapView } from '../components/MapView';
import { MOCK_ISSUES } from '../data/mockData';
import { BRAND, StatusBadge, CategoryChip, Chip, CATEGORY_CONFIG } from '../components/shared';

const MAP_PINS = MOCK_ISSUES.map(i => ({ id: i.id, mapX: i.mapX, mapY: i.mapY, category: i.category, status: i.status, title: i.title }));

// ─── Home Map Screen ───────────────────────────────────────────────
export function HomeMapScreen() {
  const navigate = useNavigate();
  const [selectedPin, setSelectedPin] = useState<any>(null);
  const [showCount, setShowCount] = useState(true);

  const issue = selectedPin ? MOCK_ISSUES.find(i => i.id === selectedPin.id) : null;

  return (
    <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {/* Map fills the background */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <MapView
          pins={MAP_PINS}
          onPinClick={pin => setSelectedPin(pin)}
          interactive
          height="100%"
        />
      </div>

      {/* Top search bar overlay */}
      <div style={{ position: 'relative', zIndex: 20, padding: '12px 16px 8px', display: 'flex', gap: 10 }}>
        <div
          onClick={() => navigate('/map/search')}
          style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, backgroundColor: '#fff', borderRadius: 14, padding: '12px 16px', boxShadow: '0 2px 12px rgba(0,0,0,0.12)', cursor: 'pointer' }}
        >
          <Search size={18} color="#9CA3AF" />
          <span style={{ fontSize: 14, color: '#9CA3AF' }}>Search wards, areas, issues...</span>
        </div>
        <button onClick={() => navigate('/notifications')} style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: '#fff', border: 'none', boxShadow: '0 2px 12px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative' }}>
          <Bell size={20} color="#374151" />
          <div style={{ position: 'absolute', top: 8, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: '#E85D04', border: '1.5px solid #fff' }} />
        </button>
        <button onClick={() => navigate('/map/filter')} style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: '#fff', border: 'none', boxShadow: '0 2px 12px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <Filter size={20} color={BRAND} />
        </button>
      </div>

      {/* Ward + issue count chip */}
      <div style={{ position: 'relative', zIndex: 20, paddingLeft: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, backgroundColor: '#fff', borderRadius: 20, padding: '6px 12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <MapPin size={12} color={BRAND} />
          <span style={{ fontSize: 12, fontWeight: 600, color: '#374151' }}>Ward 68 · Koramangala</span>
        </div>
        <div onClick={() => setShowCount(!showCount)} style={{ display: 'flex', alignItems: 'center', gap: 6, backgroundColor: '#E85D04', borderRadius: 20, padding: '6px 12px', boxShadow: '0 2px 8px rgba(232,93,4,0.3)', cursor: 'pointer' }}>
          <AlertTriangle size={11} color="#fff" />
          <span style={{ fontSize: 12, fontWeight: 600, color: '#fff' }}>5 Active Issues</span>
        </div>
      </div>

      {/* Right side controls */}
      <div style={{ position: 'absolute', right: 16, top: '40%', zIndex: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[{ icon: <ZoomIn size={18} color="#374151" />, label: '+' }, { icon: <ZoomOut size={18} color="#374151" />, label: '-' }, { icon: <Navigation size={18} color={BRAND} />, label: 'loc' }].map((btn, i) => (
          <button key={i} style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: '#fff', border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            {btn.icon}
          </button>
        ))}
      </div>

      {/* Issue detail bottom sheet (when pin selected) */}
      {issue && (
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 30 }}>
          <div style={{ backgroundColor: '#fff', borderRadius: '24px 24px 0 0', boxShadow: '0 -4px 30px rgba(0,0,0,0.12)', padding: '12px 20px 24px' }}>
            <div style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: '#E5E7EB', margin: '0 auto 16px' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div style={{ flex: 1, paddingRight: 12 }}>
                <div style={{ marginBottom: 6 }}><StatusBadge status={issue.status} /></div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#111827', margin: '0 0 4px', lineHeight: 1.3 }}>{issue.title}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <MapPin size={12} color="#9CA3AF" />
                  <p style={{ fontSize: 13, color: '#9CA3AF', margin: 0 }}>{issue.address}</p>
                </div>
              </div>
              <button onClick={() => setSelectedPin(null)} style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#F1F5F9', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <X size={16} color="#6B7280" />
              </button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderTop: '1px solid #F1F5F9' }}>
              <div style={{ display: 'flex', gap: 12 }}>
                <span style={{ fontSize: 13, color: '#6B7280' }}>👍 {issue.upvotes} upvotes</span>
                <span style={{ fontSize: 13, color: '#6B7280' }}>💬 {issue.comments.length} comments</span>
                <span style={{ fontSize: 13, color: '#6B7280' }}>{issue.id}</span>
              </div>
              <button onClick={() => navigate(`/issue/${issue.id}`)} style={{ display: 'flex', alignItems: 'center', gap: 4, backgroundColor: BRAND, border: 'none', borderRadius: 10, padding: '8px 14px', cursor: 'pointer' }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>View</span>
                <ChevronRight size={14} color="#fff" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating summary (when no pin selected) */}
      {!issue && (
        <div style={{ position: 'absolute', bottom: 12, left: 16, right: 16, zIndex: 30 }}>
          <div style={{ backgroundColor: '#fff', borderRadius: 18, padding: '14px 18px', boxShadow: '0 4px 20px rgba(0,0,0,0.12)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: 12, color: '#9CA3AF', margin: '0 0 4px' }}>Nearby issues</p>
                <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: 0 }}>Tap any pin to view details</p>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#E85D04' }} />
                  <span style={{ fontSize: 11, color: '#6B7280' }}>3 Pending</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#16A34A' }} />
                  <span style={{ fontSize: 11, color: '#6B7280' }}>2 Resolved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Map Search Screen ─────────────────────────────────────────────
export function MapSearchScreen() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const recent = ['Koramangala 4th Block', 'Indiranagar 100 Feet Road', 'HSR Layout 5th Main'];
  const popular = ['Koramangala', 'Indiranagar', 'HSR Layout', 'Whitefield', 'Marathahalli', 'BTM Layout'];
  const categories = Object.entries(CATEGORY_CONFIG).map(([k, v]) => ({ key: k, ...v }));

  const filtered = query
    ? MOCK_ISSUES.filter(i => i.title.toLowerCase().includes(query.toLowerCase()) || i.address.toLowerCase().includes(query.toLowerCase()) || i.ward.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      {/* Search bar */}
      <div style={{ padding: '12px 16px', borderBottom: '1px solid #F1F5F9', display: 'flex', gap: 10, alignItems: 'center' }}>
        <button onClick={() => navigate(-1)} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#F8F9FA', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
          <X size={18} color="#374151" />
        </button>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, backgroundColor: '#F8F9FA', borderRadius: 14, padding: '10px 16px', border: `1.5px solid ${BRAND}` }}>
          <Search size={18} color={BRAND} />
          <input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search wards, areas, issue types..."
            style={{ flex: 1, border: 'none', background: 'none', fontSize: 14, color: '#111827', outline: 'none', fontFamily: 'Inter, sans-serif' }}
          />
          {query && <button onClick={() => setQuery('')}><X size={14} color="#9CA3AF" /></button>}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        {filtered.length > 0 ? (
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#9CA3AF', margin: '0 0 12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Search Results</p>
            {filtered.map(issue => (
              <div key={issue.id} onClick={() => navigate(`/issue/${issue.id}`)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid #F8F9FA', cursor: 'pointer' }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MapPin size={16} color={BRAND} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, fontWeight: 600, color: '#111827', margin: 0 }}>{issue.title}</p>
                  <p style={{ fontSize: 12, color: '#9CA3AF', margin: '2px 0 0' }}>{issue.ward} · {issue.id}</p>
                </div>
                <StatusBadge status={issue.status} />
              </div>
            ))}
          </div>
        ) : (
          <>
            {!query && (
              <>
                {/* Recent searches */}
                <div style={{ marginBottom: 24 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: '#9CA3AF', margin: '0 0 12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Recent Searches</p>
                  {recent.map((r, i) => (
                    <div key={i} onClick={() => setQuery(r)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid #F8F9FA', cursor: 'pointer' }}>
                      <div style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: '#F8F9FA', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Search size={15} color="#9CA3AF" />
                      </div>
                      <span style={{ fontSize: 14, color: '#374151' }}>{r}</span>
                    </div>
                  ))}
                </div>

                {/* Popular areas */}
                <div style={{ marginBottom: 24 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: '#9CA3AF', margin: '0 0 12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Popular Areas</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {popular.map(area => (
                      <button key={area} onClick={() => setQuery(area)} style={{ padding: '8px 16px', borderRadius: 20, backgroundColor: '#F1F5F9', border: 'none', fontSize: 13, color: '#374151', cursor: 'pointer' }}>{area}</button>
                    ))}
                  </div>
                </div>

                {/* Issue categories */}
                <div>
                  <p style={{ fontSize: 12, fontWeight: 600, color: '#9CA3AF', margin: '0 0 12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Browse by Category</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    {categories.map(cat => {
                      const Icon = cat.Icon;
                      return (
                        <div key={cat.key} onClick={() => setQuery(cat.label)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px', backgroundColor: '#F8F9FA', borderRadius: 12, cursor: 'pointer' }}>
                          <Icon size={18} color={cat.color} />
                          <span style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>{cat.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {query && (
              <div style={{ textAlign: 'center', paddingTop: 40 }}>
                <p style={{ fontSize: 16, color: '#6B7280' }}>No results for "{query}"</p>
                <p style={{ fontSize: 13, color: '#9CA3AF' }}>Try searching for a ward name, area, or issue type</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ─── Map Filter Screen ─────────────────────────────────────────────
export function MapFilterScreen() {
  const navigate = useNavigate();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [selectedSeverities, setSelectedSeverities] = useState<string[]>([]);
  const [myReports, setMyReports] = useState(false);
  const [nearbyOnly, setNearbyOnly] = useState(false);

  const toggle = (arr: string[], setArr: Function, val: string) => {
    setArr(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val]);
  };

  const hasFilters = selectedCategories.length + selectedStatuses.length + selectedSeverities.length > 0 || myReports || nearbyOnly;

  const categories = ['Roads', 'Garbage', 'Water', 'Drainage', 'Streetlights', 'Sewage', 'Safety', 'Other'];
  const statuses = ['Reported', 'Assigned', 'In Progress', 'Resolved', 'Rejected'];
  const severities = ['Low', 'Medium', 'High', 'Critical'];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#fff', borderBottom: '1px solid #F1F5F9', padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={() => navigate(-1)} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#F8F9FA', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <X size={18} color="#374151" />
          </button>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#111827', margin: 0 }}>Filter Issues</h2>
        </div>
        {hasFilters && (
          <button onClick={() => { setSelectedCategories([]); setSelectedStatuses([]); setSelectedSeverities([]); setMyReports(false); setNearbyOnly(false); }} style={{ fontSize: 13, fontWeight: 600, color: '#E85D04', background: 'none', border: 'none', cursor: 'pointer' }}>Clear All</button>
        )}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        {/* Category */}
        <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: '16px', marginBottom: 12 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#374151', margin: '0 0 12px' }}>Category</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {categories.map(c => <Chip key={c} label={c} selected={selectedCategories.includes(c)} onClick={() => toggle(selectedCategories, setSelectedCategories, c)} />)}
          </div>
        </div>

        {/* Status */}
        <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: '16px', marginBottom: 12 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#374151', margin: '0 0 12px' }}>Status</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {statuses.map(s => <Chip key={s} label={s} selected={selectedStatuses.includes(s)} onClick={() => toggle(selectedStatuses, setSelectedStatuses, s)} />)}
          </div>
        </div>

        {/* Severity */}
        <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: '16px', marginBottom: 12 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#374151', margin: '0 0 12px' }}>Severity</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {severities.map(s => <Chip key={s} label={s} selected={selectedSeverities.includes(s)} onClick={() => toggle(selectedSeverities, setSelectedSeverities, s)} color={s === 'Critical' ? '#DC2626' : s === 'High' ? '#E85D04' : s === 'Medium' ? '#D97706' : '#16A34A'} />)}
          </div>
        </div>

        {/* Toggles */}
        <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: '16px', marginBottom: 12 }}>
          {[
            { label: 'My Reports Only', desc: 'Show only issues I reported', value: myReports, set: setMyReports },
            { label: 'Nearby Only', desc: 'Issues within 2km of my location', value: nearbyOnly, set: setNearbyOnly },
          ].map((t, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: i > 0 ? '14px 0 0' : '0 0 14px', borderBottom: i === 0 ? '1px solid #F1F5F9' : 'none' }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 600, color: '#111827', margin: 0 }}>{t.label}</p>
                <p style={{ fontSize: 12, color: '#9CA3AF', margin: '2px 0 0' }}>{t.desc}</p>
              </div>
              <div onClick={() => t.set(!t.value)} style={{ width: 48, height: 28, borderRadius: 14, backgroundColor: t.value ? BRAND : '#CBD5E1', padding: 2, cursor: 'pointer', transition: 'all 0.2s', flexShrink: 0 }}>
                <div style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: '#fff', transform: t.value ? 'translateX(20px)' : 'translateX(0)', transition: 'transform 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '16px 20px 24px', backgroundColor: '#fff', borderTop: '1px solid #F1F5F9' }}>
        <button onClick={() => navigate('/map')} style={{ width: '100%', padding: '16px', backgroundColor: BRAND, color: '#fff', border: 'none', borderRadius: 14, fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
          Apply Filters {hasFilters ? `(${selectedCategories.length + selectedStatuses.length + selectedSeverities.length + (myReports ? 1 : 0) + (nearbyOnly ? 1 : 0)})` : ''}
        </button>
      </div>
    </div>
  );
}
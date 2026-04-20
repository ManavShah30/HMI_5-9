import { useState } from 'react';
import { useNavigate } from 'react-router';
import { WifiOff, AlertTriangle, RefreshCw, ArrowLeft, Navigation } from 'lucide-react';
import { BRAND, BRAND_LIGHT, PrimaryButton, SecondaryButton } from '../components/shared';

// ─── Offline / No Internet Screen ─────────────────────────────────
export function OfflineScreen() {
  const navigate = useNavigate();
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <div style={{ padding: '16px', borderBottom: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={() => navigate(-1)} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#F8F9FA', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <ArrowLeft size={20} color="#111827" />
        </button>
        <h2 style={{ fontSize: 17, fontWeight: 600, color: '#111827', margin: 0 }}>Connection Status</h2>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 32px', textAlign: 'center', gap: 24 }}>
        <div style={{ width: 100, height: 100, borderRadius: 50, backgroundColor: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <WifiOff size={44} color="#9CA3AF" />
          <div style={{ position: 'absolute', top: -4, right: -4, width: 28, height: 28, borderRadius: 14, backgroundColor: '#E85D04', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff' }}>
            <span style={{ fontSize: 14, color: '#fff' }}>!</span>
          </div>
        </div>

        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#111827', margin: '0 0 10px' }}>You're Offline</h2>
          <p style={{ fontSize: 15, color: '#6B7280', margin: 0, lineHeight: 1.6 }}>No internet connection detected. Some features of CivicVoice require connectivity to work.</p>
        </div>

        <div style={{ width: '100%', backgroundColor: '#FFF4E6', borderRadius: 16, padding: '16px 18px', textAlign: 'left' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#92400E', margin: '0 0 10px' }}>What's still available offline:</p>
          {['View previously loaded reports', 'Continue editing a saved draft', 'Access your report history', 'Read your notifications'].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: i < 3 ? 8 : 0 }}>
              <div style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: '#FDE68A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: 11 }}>✓</span>
              </div>
              <span style={{ fontSize: 13, color: '#92400E' }}>{item}</span>
            </div>
          ))}
        </div>

        <div style={{ width: '100%', backgroundColor: '#F1F5F9', borderRadius: 14, padding: '14px 18px' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#374151', margin: '0 0 6px' }}>📝 Draft preserved</p>
          <p style={{ fontSize: 12, color: '#6B7280', margin: 0 }}>Your unfinished report has been auto-saved. You can submit it once you're back online.</p>
        </div>
      </div>

      <div style={{ padding: '0 24px 32px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button
          onClick={() => navigate('/map')}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', padding: '16px', backgroundColor: BRAND, border: 'none', borderRadius: 14, cursor: 'pointer' }}
        >
          <RefreshCw size={18} color="#fff" />
          <span style={{ fontSize: 16, fontWeight: 600, color: '#fff' }}>Try Again</span>
        </button>
        <SecondaryButton onClick={() => navigate('/drafts/edit')}>Continue Offline</SecondaryButton>
      </div>
    </div>
  );
}

// ─── Error State Screen ────────────────────────────────────────────
export function ErrorStateScreen() {
  const navigate = useNavigate();
  const [retrying, setRetrying] = useState(false);

  const handleRetry = () => {
    setRetrying(true);
    setTimeout(() => { setRetrying(false); navigate('/map'); }, 2000);
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <div style={{ padding: '16px', borderBottom: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={() => navigate(-1)} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#F8F9FA', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <ArrowLeft size={20} color="#111827" />
        </button>
        <h2 style={{ fontSize: 17, fontWeight: 600, color: '#111827', margin: 0 }}>Something Went Wrong</h2>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 32px', textAlign: 'center', gap: 24 }}>
        <div style={{ width: 100, height: 100, borderRadius: 50, backgroundColor: '#FFF0F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AlertTriangle size={48} color="#DC2626" />
        </div>

        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#111827', margin: '0 0 10px' }}>Oops! An Error Occurred</h2>
          <p style={{ fontSize: 15, color: '#6B7280', margin: 0, lineHeight: 1.6 }}>We couldn't complete this action. This might be a temporary issue with the server or your connection.</p>
        </div>

        <div style={{ width: '100%', backgroundColor: '#F8F9FA', borderRadius: 14, padding: '14px 18px', textAlign: 'left' }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: '#9CA3AF', margin: '0 0 6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Error Details</p>
          <p style={{ fontSize: 13, fontFamily: 'monospace', color: '#374151', margin: 0, backgroundColor: '#fff', padding: '8px 12px', borderRadius: 8 }}>
            Error: Network request failed<br />Code: 503 Service Unavailable
          </p>
        </div>
      </div>

      <div style={{ padding: '0 24px 32px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button
          onClick={handleRetry}
          disabled={retrying}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', padding: '16px', backgroundColor: retrying ? '#CBD5E1' : BRAND, border: 'none', borderRadius: 14, cursor: retrying ? 'not-allowed' : 'pointer' }}
        >
          <RefreshCw size={18} color="#fff" style={{ animation: retrying ? 'spin 0.8s linear infinite' : 'none' }} />
          <span style={{ fontSize: 16, fontWeight: 600, color: '#fff' }}>{retrying ? 'Retrying...' : 'Try Again'}</span>
        </button>
        <SecondaryButton onClick={() => navigate('/settings/support')}>Report This Error</SecondaryButton>
      </div>
    </div>
  );
}

// ─── Permission Denied Screen ──────────────────────────────────────
export function PermissionDeniedScreen() {
  const navigate = useNavigate();
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <div style={{ padding: '16px', borderBottom: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={() => navigate(-1)} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#F8F9FA', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <ArrowLeft size={20} color="#111827" />
        </button>
        <h2 style={{ fontSize: 17, fontWeight: 600, color: '#111827', margin: 0 }}>Permission Required</h2>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 32px', textAlign: 'center', gap: 24 }}>
        <div style={{ width: 100, height: 100, borderRadius: 50, backgroundColor: '#FFF4E6', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <Navigation size={44} color="#E85D04" />
          <div style={{ position: 'absolute', top: -4, right: -4, width: 28, height: 28, borderRadius: 14, backgroundColor: '#DC2626', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff' }}>
            <span style={{ color: '#fff', fontSize: 14 }}>✕</span>
          </div>
        </div>

        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#111827', margin: '0 0 10px' }}>Location Access Denied</h2>
          <p style={{ fontSize: 15, color: '#6B7280', margin: 0, lineHeight: 1.6 }}>CivicVoice needs location access to accurately place your reports on the map and identify your ward.</p>
        </div>

        <div style={{ width: '100%', backgroundColor: '#F8F9FA', borderRadius: 16, padding: '16px 18px', textAlign: 'left' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#374151', margin: '0 0 12px' }}>How to enable location:</p>
          {['Open your phone Settings', 'Go to Apps → CivicVoice', 'Tap Permissions → Location', 'Select "Allow while using app"'].map((step, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: i < 3 ? 10 : 0 }}>
              <div style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: BRAND_LIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: BRAND }}>{i + 1}</span>
              </div>
              <p style={{ fontSize: 13, color: '#374151', margin: 0, lineHeight: 1.4, paddingTop: 3 }}>{step}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '0 24px 32px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <PrimaryButton onClick={() => navigate('/map')}>Open Phone Settings</PrimaryButton>
        <button onClick={() => navigate('/map')} style={{ fontSize: 14, color: '#9CA3AF', background: 'none', border: 'none', cursor: 'pointer', padding: '8px' }}>Continue without location</button>
      </div>
    </div>
  );
}

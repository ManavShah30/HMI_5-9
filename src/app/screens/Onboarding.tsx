import { useNavigate } from 'react-router';
import { MapPin, Shield, Zap, Bell, Navigation } from 'lucide-react';
import { BRAND, BRAND_LIGHT, PrimaryButton, SecondaryButton } from '../components/shared';

// ─── Splash Screen ────────────────────────────────────────────────
export function SplashScreen() {
  const navigate = useNavigate();
  setTimeout(() => navigate('/welcome'), 2500);
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(160deg, #0043A8 0%, #0056D2 50%, #1A7FFF 100%)`, minHeight: '100%' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <div style={{ width: 90, height: 90, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)' }}>
          <MapPin size={46} color="#fff" strokeWidth={2} />
        </div>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, color: '#fff', margin: 0, letterSpacing: '-0.5px' }}>CivicVoice</h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', margin: '4px 0 0', letterSpacing: '2px' }}>INDIA · नागरिक सेवा</p>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 60, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{ width: i === 0 ? 24 : 8, height: 8, borderRadius: 4, backgroundColor: i === 0 ? '#fff' : 'rgba(255,255,255,0.3)', transition: 'all 0.3s' }} />
          ))}
        </div>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, margin: 0 }}>Loading...</p>
      </div>

      <div style={{ position: 'absolute', bottom: 20, display: 'flex', alignItems: 'center', gap: 6 }}>
        <Shield size={12} color="rgba(255,255,255,0.5)" />
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, margin: 0 }}>Powered by Smart City Mission, India</p>
      </div>

      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: 60, right: -40, width: 160, height: 160, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 20, right: -80, width: 240, height: 240, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.07)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 80, left: -60, width: 200, height: 200, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.08)', pointerEvents: 'none' }} />
    </div>
  );
}

// ─── Welcome Screen ────────────────────────────────────────────────
export function WelcomeScreen() {
  const navigate = useNavigate();
  const features = [
    { icon: '📍', title: 'Report Issues Instantly', desc: 'Tap to place a pin and report any civic problem in seconds.' },
    { icon: '📊', title: 'Track in Real Time', desc: 'Follow every step from Reported to Resolved with full transparency.' },
    { icon: '🏘️', title: 'Your Ward, Your Voice', desc: 'See what your neighbors are reporting and support their issues.' },
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      {/* Hero */}
      <div style={{ background: `linear-gradient(160deg, #0043A8 0%, #0056D2 100%)`, padding: '40px 32px 50px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -30, right: -30, width: 160, height: 160, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.15)' }} />
        <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.08)' }} />
        <div style={{ width: 70, height: 70, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
          <MapPin size={34} color="#fff" />
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: '#fff', margin: '0 0 10px', letterSpacing: '-0.5px', lineHeight: 1.2 }}>Make Your City<br />Better</h1>
        <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.8)', margin: 0, lineHeight: 1.5 }}>Report civic issues, track resolutions, and be the change your city needs.</p>
      </div>

      {/* Wave */}
      <div style={{ height: 30, backgroundColor: '#0056D2', position: 'relative', overflow: 'hidden', marginTop: -1 }}>
        <svg viewBox="0 0 390 30" style={{ position: 'absolute', bottom: 0, width: '100%' }}>
          <path d="M0,30 Q97.5,0 195,30 Q292.5,60 390,30 L390,30 L0,30Z" fill="#fff" />
        </svg>
      </div>

      {/* Features */}
      <div style={{ flex: 1, padding: '16px 24px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {features.map((f, i) => (
          <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <div style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: BRAND_LIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{f.icon}</div>
            <div>
              <p style={{ fontSize: 15, fontWeight: 700, color: '#111827', margin: '0 0 4px' }}>{f.title}</p>
              <p style={{ fontSize: 14, color: '#6B7280', margin: 0, lineHeight: 1.5 }}>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div style={{ padding: '0 24px 32px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <PrimaryButton onClick={() => navigate('/permissions/location')}>Get Started — It's Free</PrimaryButton>
        <button onClick={() => navigate('/map')} style={{ background: 'none', border: 'none', color: '#9CA3AF', fontSize: 14, cursor: 'pointer', padding: '8px' }}>
          Continue as Guest →
        </button>
      </div>

      <p style={{ textAlign: 'center', fontSize: 11, color: '#CBD5E1', paddingBottom: 16, margin: 0 }}>By continuing, you agree to our Terms & Privacy Policy</p>
    </div>
  );
}

// ─── Location Permission Screen ────────────────────────────────────
export function LocationPermissionScreen() {
  const navigate = useNavigate();
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff', padding: '0 24px' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, textAlign: 'center' }}>
        <div style={{ width: 120, height: 120, borderRadius: 40, background: `linear-gradient(135deg, ${BRAND_LIGHT} 0%, #DCEEFF 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <Navigation size={52} color={BRAND} strokeWidth={2} />
          <div style={{ position: 'absolute', top: -8, right: -8, width: 32, height: 32, borderRadius: 16, backgroundColor: '#16A34A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 16 }}>📍</span>
          </div>
        </div>

        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#111827', margin: '0 0 12px', lineHeight: 1.2 }}>Enable Location Access</h1>
          <p style={{ fontSize: 15, color: '#6B7280', margin: 0, lineHeight: 1.6 }}>CivicVoice uses your location to accurately place issue reports on the map, find issues near you, and notify your local municipal ward.</p>
        </div>

        <div style={{ backgroundColor: '#F8F9FA', borderRadius: 16, padding: '16px 20px', width: '100%', textAlign: 'left' }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#374151', margin: '0 0 10px' }}>Why we need this:</p>
          {['Pinpoint the exact location of your report', 'Show civic issues in your neighborhood', 'Auto-fill your ward and address details'].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: i < 2 ? 8 : 0 }}>
              <div style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: BRAND_LIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: 11, color: BRAND }}>✓</span>
              </div>
              <span style={{ fontSize: 13, color: '#6B7280' }}>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ paddingBottom: 40, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <PrimaryButton onClick={() => navigate('/permissions/notification')}>Allow Location Access</PrimaryButton>
        <SecondaryButton onClick={() => navigate('/permission-denied')}>Not Now</SecondaryButton>
      </div>
    </div>
  );
}

// ─── Notification Permission Screen ────────────────────────────────
export function NotificationPermissionScreen() {
  const navigate = useNavigate();
  const alerts = [
    { emoji: '🔔', text: 'Status updates on your reports' },
    { emoji: '⚡', text: 'SLA breach warnings from authorities' },
    { emoji: '✅', text: 'Resolution confirmations' },
    { emoji: '💬', text: 'Official replies from the municipality' },
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff', padding: '0 24px' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, textAlign: 'center' }}>
        <div style={{ width: 120, height: 120, borderRadius: 40, background: `linear-gradient(135deg, #FFF4E6 0%, #FFE4C8 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <Bell size={52} color="#E85D04" strokeWidth={2} />
          <div style={{ position: 'absolute', top: -8, right: -8, width: 32, height: 32, borderRadius: 16, backgroundColor: '#0056D2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 16 }}>📣</span>
          </div>
        </div>

        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#111827', margin: '0 0 12px' }}>Stay Updated</h1>
          <p style={{ fontSize: 15, color: '#6B7280', margin: 0, lineHeight: 1.6 }}>Receive real-time notifications about your reports. Never miss an important update from municipal authorities.</p>
        </div>

        <div style={{ backgroundColor: '#F8F9FA', borderRadius: 16, padding: '16px 20px', width: '100%', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {alerts.map((a, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 20 }}>{a.emoji}</span>
              <span style={{ fontSize: 14, color: '#374151' }}>{a.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ paddingBottom: 40, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <PrimaryButton onClick={() => navigate('/auth/signin')}>Allow Notifications</PrimaryButton>
        <SecondaryButton onClick={() => navigate('/auth/signin')}>Skip for Now</SecondaryButton>
      </div>
    </div>
  );
}

import { Outlet, useLocation, useNavigate } from 'react-router';
import { Map, Users, BarChart2, User, Plus, Bell } from 'lucide-react';
import { BRAND } from './shared';

const NAV_TABS = [
  { path: '/map', label: 'Map', Icon: Map },
  { path: '/community', label: 'Community', Icon: Users },
  { path: '/dashboard', label: 'Dashboard', Icon: BarChart2 },
  { path: '/profile', label: 'Profile', Icon: User },
];

const BOTTOM_NAV_PATHS = ['/map', '/community', '/dashboard', '/profile', '/my-reports', '/notifications'];
const FAB_PATHS = ['/map'];

export function PhoneLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const showNav = BOTTOM_NAV_PATHS.some(p => location.pathname === p || location.pathname.startsWith(p + '/'));
  const showFab = FAB_PATHS.some(p => location.pathname === p);

  const activeTab = NAV_TABS.find(t => location.pathname.startsWith(t.path))?.path;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#1A1A2E', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
      <div style={{
        position: 'relative', width: '100%', maxWidth: 430, height: '100vh', maxHeight: 880,
        backgroundColor: '#fff', borderRadius: 40, overflow: 'hidden',
        boxShadow: '0 40px 120px rgba(0,0,0,0.6), 0 0 0 8px #2a2a3e',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* Notch */}
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 130, height: 36, backgroundColor: '#1A1A2E', borderRadius: '0 0 20px 20px', zIndex: 100 }} />

        {/* Status Bar */}
        <div style={{ height: 48, display: 'flex', alignItems: 'center', paddingLeft: 28, paddingRight: 28, paddingTop: 8, flexShrink: 0, backgroundColor: 'transparent', position: 'relative', zIndex: 99 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: '#111827' }}>9:41</span>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
            <svg width="16" height="12" viewBox="0 0 16 12"><rect x="0" y="5" width="3" height="7" fill="#111827" rx="0.5"/><rect x="4.5" y="3" width="3" height="9" fill="#111827" rx="0.5"/><rect x="9" y="1" width="3" height="11" fill="#111827" rx="0.5"/><rect x="13.5" y="0" width="2.5" height="12" fill="#E5E7EB" rx="0.5"/></svg>
            <svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 3 C5 3 2.5 4.5 1 6.5 L2.5 8 C3.7 6.5 5.7 5.5 8 5.5 C10.3 5.5 12.3 6.5 13.5 8 L15 6.5 C13.5 4.5 11 3 8 3Z" fill="#111827"/><path d="M8 7 C6.5 7 5.2 7.8 4.2 9 L5.7 10.5 C6.4 9.7 7.1 9.2 8 9.2 C8.9 9.2 9.6 9.7 10.3 10.5 L11.8 9 C10.8 7.8 9.5 7 8 7Z" fill="#111827"/><circle cx="8" cy="12" r="1.5" fill="#111827"/></svg>
            <svg width="25" height="12" viewBox="0 0 25 12"><rect x="0" y="1" width="22" height="10" rx="2" stroke="#111827" strokeWidth="1.2" fill="none"/><rect x="22.5" y="3.5" width="2.5" height="5" rx="1" fill="#111827"/><rect x="1.5" y="2.5" width="17" height="7" rx="1" fill="#111827"/></svg>
          </div>
        </div>

        {/* Content Area */}
        <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative', scrollbarWidth: 'none' }}>
          <style>{`
            div::-webkit-scrollbar { display: none; }
            @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
          `}</style>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', animation: 'fadeIn 0.2s ease-out' }}>
            <Outlet />
          </div>
        </div>

        {/* Bottom Nav */}
        {showNav && (
          <div style={{ borderTop: '1px solid #F1F5F9', backgroundColor: '#fff', paddingBottom: 12, flexShrink: 0, position: 'relative', zIndex: 50 }}>
            {/* FAB */}
            {showFab && (
              <div style={{ position: 'absolute', top: -28, left: '50%', transform: 'translateX(-50%)', zIndex: 60 }}>
                <button
                  onClick={() => navigate('/report/start')}
                  style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: BRAND, border: '3px solid #fff', boxShadow: '0 4px 16px rgba(0,86,210,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                >
                  <Plus size={26} color="#fff" strokeWidth={2.5} />
                </button>
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', paddingTop: 8, paddingLeft: 8, paddingRight: 8 }}>
              {NAV_TABS.map(({ path, label, Icon }) => {
                const isActive = path === activeTab;
                return (
                  <button
                    key={path}
                    onClick={() => navigate(path)}
                    style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, padding: '8px 4px', background: 'none', border: 'none', cursor: 'pointer', position: 'relative' }}
                  >
                    {path === '/notifications' ? (
                      <div style={{ position: 'relative' }}>
                        <Bell size={22} color={isActive ? BRAND : '#9CA3AF'} strokeWidth={isActive ? 2.2 : 1.8} />
                      </div>
                    ) : (
                      <Icon size={22} color={isActive ? BRAND : '#9CA3AF'} strokeWidth={isActive ? 2.2 : 1.8} />
                    )}
                    <span style={{ fontSize: 10, fontWeight: isActive ? 700 : 500, color: isActive ? BRAND : '#9CA3AF', letterSpacing: '0.01em' }}>{label}</span>
                    {isActive && <div style={{ position: 'absolute', top: 2, width: 4, height: 4, borderRadius: 2, backgroundColor: BRAND }} />}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
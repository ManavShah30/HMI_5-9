import { useNavigate, useParams } from 'react-router';
import { Bell, CheckCircle, AlertTriangle, MessageCircle, ThumbsUp, ChevronRight, ArrowRight } from 'lucide-react';
import { NOTIFICATIONS } from '../data/mockData';
import { BRAND, BRAND_LIGHT, ALERT, ALERT_LIGHT, SUCCESS, SUCCESS_LIGHT, BackHeader } from '../components/shared';

const ICON_MAP: Record<string, any> = {
  info: { Icon: Bell, color: BRAND, bg: BRAND_LIGHT },
  success: { Icon: CheckCircle, color: SUCCESS, bg: SUCCESS_LIGHT },
  warning: { Icon: AlertTriangle, color: ALERT, bg: ALERT_LIGHT },
  heart: { Icon: ThumbsUp, color: '#7C3AED', bg: '#F3EEFF' },
  comment: { Icon: MessageCircle, color: '#374151', bg: '#F8F9FA' },
};

// ─── Notifications Screen ──────────────────────────────────────────
export function NotificationsScreen() {
  const navigate = useNavigate();
  const unreadCount = NOTIFICATIONS.filter(n => !n.read).length;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#fff', padding: '20px 20px 16px', borderBottom: '1px solid #F1F5F9' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#111827', margin: 0 }}>Notifications</h1>
          {unreadCount > 0 && (
            <div style={{ backgroundColor: BRAND, borderRadius: 12, padding: '3px 10px' }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{unreadCount} new</span>
            </div>
          )}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {NOTIFICATIONS.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: 80, textAlign: 'center', padding: '80px 32px 40px' }}>
            <div style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
              <Bell size={32} color="#9CA3AF" />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#111827', margin: '0 0 8px' }}>No Notifications</h3>
            <p style={{ fontSize: 14, color: '#6B7280', margin: 0 }}>You'll see updates about your reports here</p>
          </div>
        ) : (
          <div>
            {/* Unread */}
            {NOTIFICATIONS.filter(n => !n.read).length > 0 && (
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, color: '#9CA3AF', padding: '14px 20px 6px', margin: 0, textTransform: 'uppercase', letterSpacing: '0.06em' }}>New</p>
                {NOTIFICATIONS.filter(n => !n.read).map(notif => {
                  const { Icon, color, bg } = ICON_MAP[notif.icon] || ICON_MAP.info;
                  return (
                    <div
                      key={notif.id}
                      onClick={() => navigate(`/notifications/${notif.id}`)}
                      style={{ display: 'flex', gap: 14, padding: '14px 20px', backgroundColor: '#EEF4FF', cursor: 'pointer', borderBottom: '1px solid rgba(0,86,210,0.08)' }}
                    >
                      <div style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon size={20} color={color} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: '0 0 4px', lineHeight: 1.3 }}>{notif.title}</p>
                        <p style={{ fontSize: 13, color: '#6B7280', margin: '0 0 6px', lineHeight: 1.4 }}>{notif.body}</p>
                        <p style={{ fontSize: 11, color: '#9CA3AF', margin: 0 }}>{notif.timestamp}</p>
                      </div>
                      <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: BRAND, marginTop: 6, flexShrink: 0 }} />
                    </div>
                  );
                })}
              </div>
            )}

            {/* Read */}
            {NOTIFICATIONS.filter(n => n.read).length > 0 && (
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, color: '#9CA3AF', padding: '14px 20px 6px', margin: 0, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Earlier</p>
                {NOTIFICATIONS.filter(n => n.read).map(notif => {
                  const { Icon, color, bg } = ICON_MAP[notif.icon] || ICON_MAP.info;
                  return (
                    <div
                      key={notif.id}
                      onClick={() => navigate(`/notifications/${notif.id}`)}
                      style={{ display: 'flex', gap: 14, padding: '14px 20px', backgroundColor: '#fff', cursor: 'pointer', borderBottom: '1px solid #F8F9FA' }}
                    >
                      <div style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon size={20} color="#9CA3AF" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 14, fontWeight: 600, color: '#374151', margin: '0 0 4px', lineHeight: 1.3 }}>{notif.title}</p>
                        <p style={{ fontSize: 13, color: '#9CA3AF', margin: '0 0 6px', lineHeight: 1.4 }}>{notif.body}</p>
                        <p style={{ fontSize: 11, color: '#CBD5E1', margin: 0 }}>{notif.timestamp}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Notification Detail Screen ────────────────────────────────────
export function NotificationDetailScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const notif = NOTIFICATIONS.find(n => n.id === id) || NOTIFICATIONS[0];
  const { Icon, color, bg } = ICON_MAP[notif.icon] || ICON_MAP.info;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="Notification" />

      <div style={{ flex: 1, padding: '24px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Icon + title */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16, padding: '8px 0' }}>
          <div style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon size={32} color={color} />
          </div>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: '#111827', margin: '0 0 8px', lineHeight: 1.3 }}>{notif.title}</h2>
            <p style={{ fontSize: 14, color: '#6B7280', margin: 0, lineHeight: 1.6 }}>{notif.body}</p>
          </div>
          <p style={{ fontSize: 12, color: '#9CA3AF', margin: 0 }}>{notif.timestamp}</p>
        </div>

        {/* Related issue */}
        <div style={{ backgroundColor: '#F8F9FA', borderRadius: 16, padding: '16px 18px' }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: '#9CA3AF', margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Related Issue</p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: '0 0 4px' }}>{notif.issueId}</p>
              <p style={{ fontSize: 12, color: '#9CA3AF', margin: 0 }}>Tap to view full details</p>
            </div>
            <ChevronRight size={18} color={BRAND} />
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate(`/issue/${notif.issueId}`)}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '16px', backgroundColor: BRAND, border: 'none', borderRadius: 14, cursor: 'pointer' }}
        >
          <span style={{ fontSize: 16, fontWeight: 600, color: '#fff' }}>View Issue Details</span>
          <ArrowRight size={18} color="#fff" />
        </button>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={{ flex: 1, padding: '12px', backgroundColor: '#F8F9FA', border: 'none', borderRadius: 12, fontSize: 13, fontWeight: 600, color: '#374151', cursor: 'pointer' }}>Mark as Read</button>
          <button style={{ flex: 1, padding: '12px', backgroundColor: '#FFF0F0', border: 'none', borderRadius: 12, fontSize: 13, fontWeight: 600, color: '#E85D04', cursor: 'pointer' }}>Delete</button>
        </div>
      </div>
    </div>
  );
}

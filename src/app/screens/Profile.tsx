import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  User, Bell, Globe, Accessibility, Shield, MapPin, LogOut, HelpCircle,
  ChevronRight, Phone, MessageSquare, Mail, X, Check, Star
} from 'lucide-react';
import { USER_PROFILE } from '../data/mockData';
import { BRAND, BRAND_LIGHT, BackHeader, SettingsRow, Toggle } from '../components/shared';

// ─── Profile Screen ────────────────────────────────────────────────
export function ProfileScreen() {
  const navigate = useNavigate();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      {/* Header */}
      <div style={{ background: `linear-gradient(160deg, #0043A8 0%, #0056D2 100%)`, padding: '24px 20px 28px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -20, right: -20, width: 120, height: 120, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.15)' }} />
        <div style={{ position: 'absolute', top: -50, right: -50, width: 180, height: 180, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.08)' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 68, height: 68, borderRadius: 34, backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid rgba(255,255,255,0.4)' }}>
            <span style={{ fontSize: 26, fontWeight: 800, color: '#fff' }}>{USER_PROFILE.avatar}</span>
          </div>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: '#fff', margin: '0 0 4px' }}>{USER_PROFILE.name}</h2>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', margin: '0 0 2px' }}>{USER_PROFILE.phone}</p>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', margin: 0, display: 'flex', alignItems: 'center', gap: 4 }}>
              <MapPin size={11} /> Ward {USER_PROFILE.wardNumber} · {USER_PROFILE.ward}
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', backgroundColor: '#fff', borderBottom: '1px solid #F1F5F9', marginBottom: 8 }}>
        {[
          { value: USER_PROFILE.totalReports, label: 'Reports' },
          { value: USER_PROFILE.resolvedReports, label: 'Resolved' },
          { value: USER_PROFILE.upvotesReceived, label: 'Upvotes' },
        ].map((stat, i) => (
          <div key={i} style={{ flex: 1, textAlign: 'center', padding: '16px', borderRight: i < 2 ? '1px solid #F1F5F9' : 'none' }}>
            <p style={{ fontSize: 22, fontWeight: 800, color: BRAND, margin: '0 0 2px' }}>{stat.value}</p>
            <p style={{ fontSize: 11, color: '#9CA3AF', margin: 0, fontWeight: 500 }}>{stat.label}</p>
          </div>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Account section */}
        <div style={{ backgroundColor: '#fff', borderRadius: 16, margin: '0 0 8px', overflow: 'hidden' }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', padding: '12px 20px 6px', margin: 0, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Account</p>
          <SettingsRow icon={<User size={18} color={BRAND} />} label="Edit Profile" value={USER_PROFILE.name} onClick={() => {}} />
          <SettingsRow icon={<MapPin size={18} color="#16A34A" />} label="My Ward" value={`Ward ${USER_PROFILE.wardNumber} · ${USER_PROFILE.ward}`} onClick={() => {}} />
          <SettingsRow icon={<Star size={18} color="#F59E0B" />} label="My Reports" value="6 total" onClick={() => navigate('/my-reports')} />
        </div>

        {/* Preferences section */}
        <div style={{ backgroundColor: '#fff', borderRadius: 16, margin: '0 0 8px', overflow: 'hidden' }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', padding: '12px 20px 6px', margin: 0, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Preferences</p>
          <SettingsRow icon={<Globe size={18} color="#7C3AED" />} label="Language" value={USER_PROFILE.language} onClick={() => navigate('/settings/language')} />
          <SettingsRow icon={<Bell size={18} color="#E85D04" />} label="Notifications" onClick={() => navigate('/settings')} />
          <SettingsRow icon={<Accessibility size={18} color="#0369A1" />} label="Accessibility" onClick={() => navigate('/settings/accessibility')} />
        </div>

        {/* Support section */}
        <div style={{ backgroundColor: '#fff', borderRadius: 16, margin: '0 0 8px', overflow: 'hidden' }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', padding: '12px 20px 6px', margin: 0, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Support</p>
          <SettingsRow icon={<HelpCircle size={18} color="#374151" />} label="Help & FAQ" onClick={() => navigate('/settings/help')} />
          <SettingsRow icon={<MessageSquare size={18} color="#374151" />} label="Contact Support" onClick={() => navigate('/settings/support')} />
          <SettingsRow icon={<Shield size={18} color="#374151" />} label="Privacy Policy" onClick={() => {}} />
        </div>

        {/* Logout */}
        <div style={{ backgroundColor: '#fff', borderRadius: 16, margin: '0 0 8px', overflow: 'hidden' }}>
          <SettingsRow icon={<LogOut size={18} color="#DC2626" />} label="Sign Out" onClick={() => navigate('/auth/signin')} danger />
        </div>

        <div style={{ padding: '8px 20px 24px', textAlign: 'center' }}>
          <p style={{ fontSize: 12, color: '#CBD5E1', margin: 0 }}>CivicVoice v2.1.0 · Member since {USER_PROFILE.memberSince}</p>
        </div>
      </div>
    </div>
  );
}

// ─── Settings Screen ───────────────────────────────────────────────
export function SettingsScreen() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState({ statusUpdates: true, comments: true, slaAlerts: true, community: false });

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      <BackHeader title="Settings" />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Notifications */}
        <div style={{ backgroundColor: '#fff', margin: '16px 0 8px', overflow: 'hidden' }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', padding: '12px 20px 6px', margin: 0, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Notifications</p>
          {[
            { key: 'statusUpdates', label: 'Status Updates', desc: 'When your report status changes' },
            { key: 'comments', label: 'Comments & Replies', desc: 'Official and citizen responses' },
            { key: 'slaAlerts', label: 'SLA Alerts', desc: 'When resolution deadline is at risk' },
            { key: 'community', label: 'Community Activity', desc: 'Trending issues near you' },
          ].map((item, i) => (
            <div key={item.key} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px', borderBottom: i < 3 ? '1px solid #F8F9FA' : 'none' }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 15, fontWeight: 500, color: '#111827', margin: 0 }}>{item.label}</p>
                <p style={{ fontSize: 12, color: '#9CA3AF', margin: '2px 0 0' }}>{item.desc}</p>
              </div>
              <Toggle enabled={notifications[item.key as keyof typeof notifications]} onToggle={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key as keyof typeof notifications] }))} />
            </div>
          ))}
        </div>

        {/* Other settings */}
        <div style={{ backgroundColor: '#fff', margin: '0 0 8px', overflow: 'hidden' }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', padding: '12px 20px 6px', margin: 0, textTransform: 'uppercase', letterSpacing: '0.06em' }}>App Preferences</p>
          <SettingsRow icon={<Globe size={18} color="#7C3AED" />} label="Language" value="English" onClick={() => navigate('/settings/language')} />
          <SettingsRow icon={<Accessibility size={18} color="#0369A1" />} label="Accessibility" onClick={() => navigate('/settings/accessibility')} />
          <SettingsRow icon={<MapPin size={18} color="#16A34A" />} label="Location Preferences" value="Always On" onClick={() => {}} />
          <SettingsRow icon={<Shield size={18} color="#374151" />} label="Privacy" onClick={() => {}} />
        </div>

        <div style={{ backgroundColor: '#fff', margin: '0 0 24px', overflow: 'hidden' }}>
          <SettingsRow icon={<LogOut size={18} color="#DC2626" />} label="Sign Out" onClick={() => navigate('/auth/signin')} danger />
        </div>
      </div>
    </div>
  );
}

// ─── Language Selection Screen ─────────────────────────────────────
export function LanguageSelectionScreen() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState('English');

  const languages = [
    { code: 'en', name: 'English', native: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'Hindi', native: 'हिंदी', flag: '🇮🇳' },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', flag: '🇮🇳' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்', flag: '🇮🇳' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు', flag: '🇮🇳' },
    { code: 'mr', name: 'Marathi', native: 'मराठी', flag: '🇮🇳' },
    { code: 'bn', name: 'Bengali', native: 'বাংলা', flag: '🇮🇳' },
    { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', flag: '🇮🇳' },
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="Select Language" />
      <div style={{ padding: '16px 20px 12px' }}>
        <p style={{ fontSize: 14, color: '#6B7280', margin: 0 }}>CivicVoice supports multiple Indian languages for a better experience</p>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px' }}>
        {languages.map(lang => {
          const isSelected = selected === lang.name;
          return (
            <div
              key={lang.code}
              onClick={() => setSelected(lang.name)}
              style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 14, border: `2px solid ${isSelected ? BRAND : 'transparent'}`, backgroundColor: isSelected ? BRAND_LIGHT : '#F8F9FA', marginBottom: 8, cursor: 'pointer', transition: 'all 0.15s' }}
            >
              <span style={{ fontSize: 24 }}>{lang.flag}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 15, fontWeight: 700, color: isSelected ? BRAND : '#111827', margin: 0 }}>{lang.name}</p>
                <p style={{ fontSize: 13, color: '#9CA3AF', margin: '2px 0 0' }}>{lang.native}</p>
              </div>
              {isSelected && (
                <div style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: BRAND, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Check size={13} color="#fff" strokeWidth={3} />
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ padding: '16px 20px 32px' }}>
        <button onClick={() => navigate(-1)} style={{ width: '100%', padding: '16px', backgroundColor: BRAND, color: '#fff', border: 'none', borderRadius: 14, fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
          Save — {selected}
        </button>
      </div>
    </div>
  );
}

// ─── Accessibility Settings Screen ─────────────────────────────────
export function AccessibilitySettingsScreen() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    largeText: false, highContrast: false, reducedMotion: false, simplifiedUI: false, screenReader: false,
  });

  const toggle = (key: keyof typeof settings) => setSettings(prev => ({ ...prev, [key]: !prev[key] }));

  const options = [
    { key: 'largeText', label: 'Larger Text', desc: 'Increase font size throughout the app', icon: '🔡' },
    { key: 'highContrast', label: 'High Contrast Mode', desc: 'Increase color contrast for better visibility', icon: '🎨' },
    { key: 'reducedMotion', label: 'Reduced Motion', desc: 'Minimize animations and transitions', icon: '🎬' },
    { key: 'simplifiedUI', label: 'Simplified Interface', desc: 'Show only essential elements on each screen', icon: '📱' },
    { key: 'screenReader', label: 'Screen Reader Support', desc: 'Optimized for TalkBack / VoiceOver', icon: '🔊' },
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      <BackHeader title="Accessibility" />
      <div style={{ padding: '16px 20px 12px', backgroundColor: '#fff', borderBottom: '1px solid #F1F5F9' }}>
        <p style={{ fontSize: 14, color: '#6B7280', margin: 0 }}>Customize the app to fit your accessibility needs</p>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        <div style={{ backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden' }}>
          {options.map((opt, i) => (
            <div key={opt.key} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px', borderBottom: i < options.length - 1 ? '1px solid #F8F9FA' : 'none' }}>
              <div style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: BRAND_LIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{opt.icon}</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 15, fontWeight: 600, color: '#111827', margin: 0 }}>{opt.label}</p>
                <p style={{ fontSize: 12, color: '#9CA3AF', margin: '2px 0 0', lineHeight: 1.4 }}>{opt.desc}</p>
              </div>
              <Toggle enabled={settings[opt.key as keyof typeof settings]} onToggle={() => toggle(opt.key as keyof typeof settings)} />
            </div>
          ))}
        </div>

        <div style={{ marginTop: 16, backgroundColor: '#F8F9FA', borderRadius: 14, padding: '14px 16px' }}>
          <p style={{ fontSize: 13, color: '#6B7280', margin: 0, lineHeight: 1.5 }}>Changes take effect immediately. Some features may require restarting the app.</p>
        </div>
      </div>
    </div>
  );
}

// ─── Help / FAQ Screen ─────────────────────────────────────────────
export function HelpFAQScreen() {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState<number | null>(null);

  const faqs = [
    { q: 'How do I report a civic issue?', a: 'Tap the + button on the map screen, choose a category, drop a pin at the exact location, add photos, describe the issue, set severity, and submit. The process takes less than 2 minutes.' },
    { q: 'How do I track my report?', a: 'Go to My Reports in the profile tab or tap on any of your reports on the map. You can see the full timeline from Reported to Resolved.' },
    { q: 'What happens after I submit?', a: 'Your report is assigned to the relevant municipal department within 24 hours. You get notified at every status change. Critical issues are escalated immediately.' },
    { q: 'Can I report anonymously?', a: 'Yes! In Step 8 of the report flow, choose "Stay Anonymous" and your report will be submitted without any personal information linked to it.' },
    { q: 'Why was my report marked as duplicate?', a: 'If a similar issue already exists in the same area, your report may be merged with it. You can support the existing report by upvoting it.' },
    { q: 'What does the SLA mean?', a: 'SLA (Service Level Agreement) is the expected time for resolution. Critical issues: 48 hours. High: 5 days. Medium: 10 days. Low: 15 days.' },
    { q: 'How do I change my ward?', a: 'Go to Profile → My Ward and update your location. Your ward is auto-detected based on your location.' },
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      <BackHeader title="Help & FAQ" />
      <div style={{ padding: '16px 20px', backgroundColor: '#fff', borderBottom: '1px solid #F1F5F9' }}>
        <div style={{ backgroundColor: '#F8F9FA', borderRadius: 12, padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <HelpCircle size={16} color="#9CA3AF" />
          <span style={{ fontSize: 14, color: '#9CA3AF' }}>Search FAQ...</span>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        <div style={{ backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden' }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ borderBottom: i < faqs.length - 1 ? '1px solid #F8F9FA' : 'none' }}>
              <div
                onClick={() => setExpanded(expanded === i ? null : i)}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', cursor: 'pointer', gap: 12 }}
              >
                <p style={{ fontSize: 14, fontWeight: 600, color: '#111827', margin: 0, flex: 1, lineHeight: 1.4 }}>{faq.q}</p>
                <div style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: expanded === i ? BRAND_LIGHT : '#F8F9FA', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.2s' }}>
                  <span style={{ color: expanded === i ? BRAND : '#9CA3AF', fontSize: 16, fontWeight: 700, lineHeight: 1 }}>{expanded === i ? '−' : '+'}</span>
                </div>
              </div>
              {expanded === i && (
                <div style={{ padding: '0 16px 16px', backgroundColor: BRAND_LIGHT }}>
                  <p style={{ fontSize: 14, color: '#374151', margin: 0, lineHeight: 1.6 }}>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 16, backgroundColor: '#fff', borderRadius: 16, padding: '16px 18px' }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: '0 0 12px' }}>Still need help?</p>
          <button onClick={() => navigate('/settings/support')} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '14px', backgroundColor: BRAND, border: 'none', borderRadius: 12, cursor: 'pointer' }}>
            <MessageSquare size={16} color="#fff" />
            <span style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>Contact Support</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Contact Support Screen ────────────────────────────────────────
export function ContactSupportScreen() {
  const navigate = useNavigate();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', padding: '40px 28px', textAlign: 'center', gap: 20 }}>
        <div style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Check size={36} color="#16A34A" strokeWidth={2.5} />
        </div>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: '#111827', margin: '0 0 8px' }}>Request Sent!</h2>
        <p style={{ fontSize: 14, color: '#6B7280', margin: 0, lineHeight: 1.6 }}>Our support team will respond within 24 hours at your registered email or phone.</p>
        <button onClick={() => navigate(-1)} style={{ padding: '14px 32px', backgroundColor: BRAND, color: '#fff', border: 'none', borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>Go Back</button>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="Contact Support" />
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
        {/* Contact channels */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          {[
            { icon: <Phone size={18} color="#16A34A" />, label: 'Call', sub: '1800-CIVIC', bg: '#DCFCE7' },
            { icon: <MessageSquare size={18} color={BRAND} />, label: 'Chat', sub: '9 AM – 6 PM', bg: BRAND_LIGHT },
            { icon: <Mail size={18} color="#7C3AED" />, label: 'Email', sub: '24h response', bg: '#F3EEFF' },
          ].map((ch, i) => (
            <div key={i} style={{ flex: 1, backgroundColor: ch.bg, borderRadius: 14, padding: '14px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
              {ch.icon}
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: 13, fontWeight: 700, color: '#374151', margin: 0 }}>{ch.label}</p>
                <p style={{ fontSize: 11, color: '#9CA3AF', margin: '2px 0 0' }}>{ch.sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: 20 }}>
          <p style={{ fontSize: 15, fontWeight: 700, color: '#111827', margin: '0 0 16px' }}>Send us a message</p>

          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 8 }}>Subject</label>
            <select value={subject} onChange={e => setSubject(e.target.value)} style={{ width: '100%', padding: '13px 16px', backgroundColor: '#F8F9FA', border: `1.5px solid ${subject ? BRAND : '#E5E7EB'}`, borderRadius: 12, fontSize: 14, color: subject ? '#111827' : '#9CA3AF', outline: 'none', fontFamily: 'Inter, sans-serif' }}>
              <option value="">Select a topic...</option>
              <option>Report not being resolved</option>
              <option>Issue with my account</option>
              <option>Wrong authority assigned</option>
              <option>App bug or error</option>
              <option>Other</option>
            </select>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 8 }}>Message</label>
            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Describe your issue in detail. Include your report ID if relevant."
              rows={5}
              style={{ width: '100%', padding: '13px 16px', backgroundColor: '#F8F9FA', border: `1.5px solid ${message ? BRAND : '#E5E7EB'}`, borderRadius: 12, fontSize: 14, color: '#111827', lineHeight: 1.6, resize: 'none', outline: 'none', fontFamily: 'Inter, sans-serif', boxSizing: 'border-box' }}
            />
          </div>
        </div>
      </div>

      <div style={{ padding: '0 20px 32px' }}>
        <button onClick={() => setSubmitted(true)} disabled={!subject || !message} style={{ width: '100%', padding: '16px', backgroundColor: !subject || !message ? '#CBD5E1' : BRAND, color: '#fff', border: 'none', borderRadius: 14, fontSize: 16, fontWeight: 600, cursor: !subject || !message ? 'not-allowed' : 'pointer' }}>
          Send Message
        </button>
      </div>
    </div>
  );
}

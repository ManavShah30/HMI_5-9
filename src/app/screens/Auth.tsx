import { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { Phone, ChevronDown, ArrowLeft } from 'lucide-react';
import { BRAND, BRAND_LIGHT, PrimaryButton } from '../components/shared';

// ─── Sign In Screen ────────────────────────────────────────────────
export function SignInScreen() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      {/* Header */}
      <div style={{ background: `linear-gradient(160deg, #0043A8 0%, #0056D2 100%)`, padding: '40px 28px 32px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'rgba(255,255,255,0.15)', border: 'none', width: 40, height: 40, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', marginBottom: 20 }}>
          <ArrowLeft size={18} color="#fff" />
        </button>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: '#fff', margin: '0 0 8px', lineHeight: 1.2 }}>Sign In to<br />CivicVoice</h1>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', margin: 0 }}>Enter your mobile number to get started</p>
      </div>

      <div style={{ flex: 1, padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* Phone Input */}
        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 8 }}>Mobile Number</label>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, backgroundColor: '#F8F9FA', border: '1.5px solid #E5E7EB', borderRadius: 12, padding: '0 14px', height: 52, cursor: 'pointer', flexShrink: 0 }}>
              <span style={{ fontSize: 18 }}>🇮🇳</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#374151' }}>+91</span>
              <ChevronDown size={14} color="#9CA3AF" />
            </div>
            <input
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="98765 43210"
              style={{ flex: 1, height: 52, borderRadius: 12, border: `1.5px solid ${phone.length === 10 ? BRAND : '#E5E7EB'}`, padding: '0 16px', fontSize: 17, color: '#111827', backgroundColor: '#F8F9FA', outline: 'none', fontFamily: 'Inter, sans-serif', letterSpacing: '1px' }}
            />
          </div>
          <p style={{ fontSize: 12, color: '#9CA3AF', margin: '8px 0 0' }}>We'll send a one-time password to verify your number</p>
        </div>

        {/* Trust badges */}
        <div style={{ display: 'flex', gap: 12 }}>
          {['🔒 Secure OTP', '🚫 No Spam', '✅ Verified'].map((t, i) => (
            <div key={i} style={{ flex: 1, backgroundColor: '#F8F9FA', borderRadius: 10, padding: '10px 8px', textAlign: 'center', fontSize: 11, fontWeight: 500, color: '#6B7280' }}>{t}</div>
          ))}
        </div>

        <PrimaryButton onClick={() => phone.length === 10 && navigate('/auth/otp')} disabled={phone.length !== 10}>
          Send OTP →
        </PrimaryButton>

        <div style={{ textAlign: 'center' }}>
          <span style={{ fontSize: 13, color: '#9CA3AF' }}>or </span>
          <button onClick={() => navigate('/map')} style={{ fontSize: 13, fontWeight: 600, color: BRAND, background: 'none', border: 'none', cursor: 'pointer' }}>Continue as Guest</button>
        </div>
      </div>

      <div style={{ padding: '0 24px 32px' }}>
        <div style={{ backgroundColor: BRAND_LIGHT, borderRadius: 14, padding: '14px 18px', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <Phone size={18} color={BRAND} style={{ marginTop: 1, flexShrink: 0 }} />
          <p style={{ fontSize: 13, color: '#374151', margin: 0, lineHeight: 1.5 }}>Your phone number is only used to authenticate you and send issue updates. We do not share it with third parties.</p>
        </div>
      </div>
    </div>
  );
}

// ─── OTP Screen ────────────────────────────────────────────────────
export function OTPScreen() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [error, setError] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleInput = (val: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = val.slice(-1);
    setOtp(newOtp);
    setError(false);
    if (val && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) inputRefs.current[index - 1]?.focus();
  };

  const filled = otp.every(d => d);

  const handleVerify = () => {
    const entered = otp.join('');
    if (entered === '123456') navigate('/map');
    else setError(true);
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <div style={{ background: `linear-gradient(160deg, #0043A8 0%, #0056D2 100%)`, padding: '40px 28px 32px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'rgba(255,255,255,0.15)', border: 'none', width: 40, height: 40, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', marginBottom: 20 }}>
          <ArrowLeft size={18} color="#fff" />
        </button>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: '#fff', margin: '0 0 8px' }}>Enter OTP</h1>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', margin: 0 }}>Sent to +91 98765 43210</p>
      </div>

      <div style={{ flex: 1, padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center' }}>
        <div>
          <p style={{ textAlign: 'center', fontSize: 14, color: '#6B7280', margin: '0 0 20px' }}>Enter the 6-digit code</p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={el => { inputRefs.current[i] = el; }}
                type="tel"
                maxLength={1}
                value={digit}
                onChange={e => handleInput(e.target.value, i)}
                onKeyDown={e => handleKeyDown(e, i)}
                style={{
                  width: 48, height: 56, borderRadius: 14, textAlign: 'center',
                  border: `2px solid ${error ? '#DC2626' : digit ? BRAND : '#E5E7EB'}`,
                  fontSize: 22, fontWeight: 700, color: '#111827', backgroundColor: digit ? BRAND_LIGHT : '#F8F9FA',
                  outline: 'none', fontFamily: 'Inter, sans-serif', cursor: 'text'
                }}
              />
            ))}
          </div>
          {error && <p style={{ textAlign: 'center', color: '#DC2626', fontSize: 13, marginTop: 10 }}>Incorrect OTP. Please try again.</p>}
          <p style={{ textAlign: 'center', fontSize: 12, color: '#9CA3AF', marginTop: 10 }}>Hint: use 123456 for demo</p>
        </div>

        <div style={{ width: '100%' }}>
          <PrimaryButton onClick={handleVerify} disabled={!filled}>Verify & Continue</PrimaryButton>
        </div>

        <div style={{ textAlign: 'center' }}>
          {timer > 0 ? (
            <p style={{ fontSize: 13, color: '#9CA3AF', margin: 0 }}>Resend OTP in <span style={{ color: BRAND, fontWeight: 600 }}>{timer}s</span></p>
          ) : (
            <button style={{ fontSize: 13, color: BRAND, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>Resend OTP</button>
          )}
        </div>

        <div style={{ backgroundColor: '#F8F9FA', borderRadius: 14, padding: '14px 18px', width: '100%' }}>
          <p style={{ fontSize: 12, color: '#9CA3AF', margin: 0, textAlign: 'center', lineHeight: 1.5 }}>Didn't receive the OTP? Make sure your phone has network coverage and try again.</p>
        </div>
      </div>
    </div>
  );
}

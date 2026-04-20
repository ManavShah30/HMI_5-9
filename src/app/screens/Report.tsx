import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Camera, Video, Mic, Plus, X, Check, MapPin, ChevronRight, AlertTriangle, Clock, Edit2 } from 'lucide-react';
import { MapView } from '../components/MapView';
import { BRAND, BRAND_LIGHT, BackHeader, ProgressStepper, PrimaryButton, SecondaryButton, CATEGORY_CONFIG } from '../components/shared';
import { reportDraft, resetDraft } from '../store';
import { Category, Severity } from '../data/mockData';

// ─── Category Quick Select Screen ─────────────────────────────────
export function CategoryQuickSelectScreen() {
  const navigate = useNavigate();
  const categories = Object.entries(CATEGORY_CONFIG);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="Report an Issue" />
      <div style={{ padding: '20px 20px 0' }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: '#111827', margin: '0 0 6px' }}>What's the problem?</h2>
        <p style={{ fontSize: 14, color: '#6B7280', margin: '0 0 20px' }}>Choose a category to get started</p>
      </div>
      <div style={{ flex: 1, padding: '0 16px 24px', overflowY: 'auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {categories.map(([key, cfg]) => {
            const Icon = cfg.Icon;
            return (
              <div
                key={key}
                onClick={() => { reportDraft.category = key as Category; navigate('/report/pin'); }}
                style={{ backgroundColor: '#F8F9FA', borderRadius: 18, padding: '20px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, cursor: 'pointer', border: '2px solid transparent', transition: 'all 0.15s' }}
                onMouseOver={e => (e.currentTarget.style.borderColor = cfg.color)}
                onMouseOut={e => (e.currentTarget.style.borderColor = 'transparent')}
              >
                <div style={{ width: 52, height: 52, borderRadius: 18, backgroundColor: cfg.color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={26} color={cfg.color} />
                </div>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#374151', textAlign: 'center' }}>{cfg.label}</span>
              </div>
            );
          })}
        </div>

        {/* Draft banner */}
        <div onClick={() => navigate('/drafts/edit')} style={{ marginTop: 20, backgroundColor: '#FFF4E6', borderRadius: 14, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
          <Edit2 size={18} color="#E85D04" />
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#92400E', margin: 0 }}>Continue saved draft</p>
            <p style={{ fontSize: 12, color: '#B45309', margin: '2px 0 0' }}>Garbage issue · BTM Layout · Step 4/8</p>
          </div>
          <ChevronRight size={16} color="#E85D04" />
        </div>
      </div>
    </div>
  );
}

// ─── Step 1: Pin Drop Screen ───────────────────────────────────────
export function ReportPinDropScreen() {
  const navigate = useNavigate();
  const [pinX, setPinX] = useState(reportDraft.mapX);
  const [pinY, setPinY] = useState(reportDraft.mapY);

  const handleMapClick = (x: number, y: number) => { setPinX(x); setPinY(y); };

  const handleConfirm = () => {
    reportDraft.mapX = pinX; reportDraft.mapY = pinY;
    navigate('/report/confirm-location');
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="Pin Location" />
      <ProgressStepper current={1} total={8} />
      <div style={{ padding: '16px 20px 12px' }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: '#111827', margin: '0 0 6px' }}>Where is the issue?</h2>
        <p style={{ fontSize: 14, color: '#6B7280', margin: 0 }}>Tap on the map or drag the pin to the exact location</p>
      </div>

      {/* Map */}
      <div style={{ flex: 1, position: 'relative', minHeight: 300 }}>
        <MapView dropPin dropX={pinX} dropY={pinY} onMapClick={handleMapClick} interactive height="100%" />
        <div style={{ position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)', zIndex: 20 }}>
          <div style={{ backgroundColor: 'rgba(0,0,0,0.7)', borderRadius: 20, padding: '6px 16px' }}>
            <p style={{ color: '#fff', fontSize: 12, margin: 0 }}>Tap map to reposition pin</p>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 20px 24px' }}>
        <div style={{ backgroundColor: '#F8F9FA', borderRadius: 14, padding: '12px 16px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
          <MapPin size={16} color={BRAND} />
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#374151', margin: 0 }}>MG Road, Bengaluru</p>
            <p style={{ fontSize: 12, color: '#9CA3AF', margin: '2px 0 0' }}>Near MG Road Metro Station · Ward 68</p>
          </div>
        </div>
        <PrimaryButton onClick={handleConfirm}>Confirm This Location</PrimaryButton>
      </div>
    </div>
  );
}

// ─── Step 2: Location Confirm Screen ──────────────────────────────
export function ReportLocationConfirmScreen() {
  const navigate = useNavigate();
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="Confirm Location" />
      <ProgressStepper current={2} total={8} />
      <div style={{ padding: '16px 20px 12px' }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: '#111827', margin: '0 0 4px' }}>Is this correct?</h2>
        <p style={{ fontSize: 14, color: '#6B7280', margin: 0 }}>Verify the location details before proceeding</p>
      </div>

      {/* Mini map preview */}
      <div style={{ margin: '0 20px', borderRadius: 16, overflow: 'hidden', height: 160, border: '2px solid #E5E7EB' }}>
        <MapView dropPin dropX={reportDraft.mapX} dropY={reportDraft.mapY} interactive={false} height={160} />
      </div>

      <div style={{ flex: 1, padding: '16px 20px' }}>
        <div style={{ backgroundColor: '#F8F9FA', borderRadius: 16, overflow: 'hidden' }}>
          {[
            { label: 'Address', value: 'MG Road, Bengaluru — 560001' },
            { label: 'Landmark', value: 'Near MG Road Metro Station' },
            { label: 'Ward', value: 'Ward 68 · Koramangala' },
            { label: 'Coordinates', value: '12.9754° N, 77.6068° E' },
          ].map((row, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '14px 16px', borderBottom: i < 3 ? '1px solid #E5E7EB' : 'none' }}>
              <span style={{ fontSize: 13, color: '#9CA3AF', fontWeight: 500, flexShrink: 0, marginRight: 12 }}>{row.label}</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#111827', textAlign: 'right' }}>{row.value}</span>
            </div>
          ))}
        </div>

        <button onClick={() => navigate('/report/pin')} style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16, backgroundColor: 'transparent', border: 'none', cursor: 'pointer', padding: '8px 0' }}>
          <Edit2 size={15} color={BRAND} />
          <span style={{ fontSize: 14, fontWeight: 600, color: BRAND }}>Edit location on map</span>
        </button>
      </div>

      <div style={{ padding: '0 20px 24px' }}>
        <PrimaryButton onClick={() => navigate('/report/category')}>Yes, This Is Correct</PrimaryButton>
      </div>
    </div>
  );
}

// ─── Step 3: Category Selection ────────────────────────────────────
export function ReportCategoryScreen() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<Category | ''>(reportDraft.category);

  const handleNext = () => {
    reportDraft.category = selected as Category;
    navigate('/report/photos');
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="Choose Category" />
      <ProgressStepper current={3} total={8} />
      <div style={{ padding: '16px 20px 12px' }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: '#111827', margin: '0 0 4px' }}>What type of issue is it?</h2>
        <p style={{ fontSize: 14, color: '#6B7280', margin: 0 }}>Select the most relevant category</p>
      </div>
      <div style={{ flex: 1, padding: '0 20px', overflowY: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {Object.entries(CATEGORY_CONFIG).map(([key, cfg]) => {
            const Icon = cfg.Icon;
            const isSelected = selected === key;
            return (
              <div
                key={key}
                onClick={() => setSelected(key as Category)}
                style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 14, border: `2px solid ${isSelected ? BRAND : '#F1F5F9'}`, backgroundColor: isSelected ? BRAND_LIGHT : '#fff', cursor: 'pointer', transition: 'all 0.15s' }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: cfg.color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={22} color={cfg.color} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 15, fontWeight: 600, color: '#111827', margin: 0 }}>{cfg.label}</p>
                </div>
                <div style={{ width: 22, height: 22, borderRadius: 11, border: `2px solid ${isSelected ? BRAND : '#E5E7EB'}`, backgroundColor: isSelected ? BRAND : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {isSelected && <Check size={12} color="#fff" strokeWidth={3} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ padding: '16px 20px 24px' }}>
        <PrimaryButton onClick={handleNext} disabled={!selected}>Next — Add Photos</PrimaryButton>
      </div>
    </div>
  );
}

// ─── Step 4: Photo Upload Screen ───────────────────────────────────
export function ReportPhotoScreen() {
  const navigate = useNavigate();
  const [photos, setPhotos] = useState<string[]>(['photo1', 'photo2']);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="Add Photos" />
      <ProgressStepper current={4} total={8} />
      <div style={{ padding: '16px 20px 12px' }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: '#111827', margin: '0 0 4px' }}>Show us the issue</h2>
        <p style={{ fontSize: 14, color: '#6B7280', margin: 0 }}>Photos help authorities understand the problem quickly. Add up to 5.</p>
      </div>

      <div style={{ flex: 1, padding: '0 20px', overflowY: 'auto' }}>
        {/* Photo grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 16 }}>
          {photos.map((p, i) => (
            <div key={i} style={{ aspectRatio: '1', borderRadius: 12, backgroundColor: '#F1F5F9', position: 'relative', overflow: 'hidden', border: '1px solid #E5E7EB' }}>
              <div style={{ width: '100%', height: '100%', backgroundColor: i === 0 ? '#D4E8FF' : '#FFD4D4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Camera size={24} color={i === 0 ? BRAND : '#E85D04'} />
              </div>
              <button onClick={() => setPhotos(photos.filter((_, j) => j !== i))} style={{ position: 'absolute', top: 4, right: 4, width: 22, height: 22, borderRadius: 11, backgroundColor: 'rgba(0,0,0,0.5)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <X size={11} color="#fff" />
              </button>
            </div>
          ))}
          {photos.length < 5 && (
            <div onClick={() => setPhotos([...photos, 'new'])} style={{ aspectRatio: '1', borderRadius: 12, border: `2px dashed ${BRAND}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, cursor: 'pointer', backgroundColor: BRAND_LIGHT }}>
              <Plus size={22} color={BRAND} />
              <span style={{ fontSize: 10, color: BRAND, fontWeight: 600 }}>Add</span>
            </div>
          )}
        </div>

        {/* Tips */}
        <div style={{ backgroundColor: '#F8F9FA', borderRadius: 14, padding: '14px 16px', marginBottom: 16 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#374151', margin: '0 0 8px' }}>📸 Photo Tips</p>
          {['Capture the full extent of the damage', 'Take photos in daylight if possible', 'Include a landmark or road sign for context'].map((t, i) => (
            <p key={i} style={{ fontSize: 12, color: '#6B7280', margin: i < 2 ? '0 0 4px' : 0, paddingLeft: 12 }}>• {t}</p>
          ))}
        </div>

        {/* Upload options */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => setPhotos([...photos, 'cam'])} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '14px', backgroundColor: '#F8F9FA', border: 'none', borderRadius: 14, cursor: 'pointer' }}>
            <Camera size={18} color="#374151" />
            <span style={{ fontSize: 14, fontWeight: 600, color: '#374151' }}>Camera</span>
          </button>
          <button onClick={() => setPhotos([...photos, 'gal'])} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '14px', backgroundColor: '#F8F9FA', border: 'none', borderRadius: 14, cursor: 'pointer' }}>
            <Plus size={18} color="#374151" />
            <span style={{ fontSize: 14, fontWeight: 600, color: '#374151' }}>Gallery</span>
          </button>
        </div>
      </div>

      <div style={{ padding: '16px 20px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <PrimaryButton onClick={() => navigate('/report/video')}>Next — Add Video (Optional)</PrimaryButton>
        <button onClick={() => navigate('/report/video')} style={{ fontSize: 14, color: '#9CA3AF', background: 'none', border: 'none', cursor: 'pointer', padding: '8px' }}>Skip for now</button>
      </div>
    </div>
  );
}

// ─── Step 5: Video Upload Screen ───────────────────────────────────
export function ReportVideoScreen() {
  const navigate = useNavigate();
  const [hasVideo, setHasVideo] = useState(false);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="Add Video" />
      <ProgressStepper current={5} total={8} />
      <div style={{ padding: '16px 20px 12px' }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: '#111827', margin: '0 0 4px' }}>Add a short video <span style={{ fontSize: 14, fontWeight: 400, color: '#9CA3AF' }}>(Optional)</span></h2>
        <p style={{ fontSize: 14, color: '#6B7280', margin: 0 }}>A 10–30 second video can help authorities assess severity faster</p>
      </div>

      <div style={{ flex: 1, padding: '16px 20px' }}>
        {!hasVideo ? (
          <div style={{ border: `2px dashed ${BRAND}`, borderRadius: 20, padding: '40px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, backgroundColor: BRAND_LIGHT, cursor: 'pointer' }} onClick={() => setHasVideo(true)}>
            <div style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: BRAND, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Video size={32} color="#fff" />
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: 16, fontWeight: 700, color: BRAND, margin: '0 0 6px' }}>Record or Upload Video</p>
              <p style={{ fontSize: 13, color: '#6B7280', margin: 0 }}>Max 30 seconds · MP4 or MOV</p>
            </div>
          </div>
        ) : (
          <div style={{ backgroundColor: '#F8F9FA', borderRadius: 20, padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <div style={{ width: '100%', aspectRatio: '16/9', backgroundColor: '#1A1A2E', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 0, height: 0, borderTop: '10px solid transparent', borderBottom: '10px solid transparent', borderLeft: `16px solid ${BRAND}`, marginLeft: 4 }} />
              </div>
              <div style={{ position: 'absolute', bottom: 10, left: 14, backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 8, padding: '4px 10px' }}>
                <span style={{ color: '#fff', fontSize: 12 }}>00:18</span>
              </div>
            </div>
            <button onClick={() => setHasVideo(false)} style={{ display: 'flex', alignItems: 'center', gap: 6, backgroundColor: 'transparent', border: 'none', cursor: 'pointer' }}>
              <X size={14} color="#E85D04" />
              <span style={{ fontSize: 13, color: '#E85D04', fontWeight: 600 }}>Remove Video</span>
            </button>
          </div>
        )}

        <div style={{ marginTop: 20, backgroundColor: '#F8F9FA', borderRadius: 14, padding: '14px 16px' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#374151', margin: '0 0 8px' }}>🎥 Video Tips</p>
          {['Keep it short — 10 to 30 seconds is ideal', 'Scan the full area, not just the center', 'Narrate what you see for clarity'].map((t, i) => (
            <p key={i} style={{ fontSize: 12, color: '#6B7280', margin: i < 2 ? '0 0 4px' : 0, paddingLeft: 12 }}>• {t}</p>
          ))}
        </div>
      </div>

      <div style={{ padding: '0 20px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <PrimaryButton onClick={() => navigate('/report/description')}>Next — Describe the Issue</PrimaryButton>
        <button onClick={() => navigate('/report/description')} style={{ fontSize: 14, color: '#9CA3AF', background: 'none', border: 'none', cursor: 'pointer', padding: '8px' }}>Skip video</button>
      </div>
    </div>
  );
}

// ─── Step 6: Description Screen ────────────────────────────────────
export function ReportDescriptionScreen() {
  const navigate = useNavigate();
  const [text, setText] = useState(reportDraft.description);
  const MAX = 500;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="Describe the Issue" />
      <ProgressStepper current={6} total={8} />
      <div style={{ padding: '16px 20px 12px' }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: '#111827', margin: '0 0 4px' }}>In your own words...</h2>
        <p style={{ fontSize: 14, color: '#6B7280', margin: 0 }}>Help authorities understand the problem better</p>
      </div>

      <div style={{ flex: 1, padding: '0 20px', overflowY: 'auto' }}>
        <div style={{ position: 'relative', marginBottom: 16 }}>
          <textarea
            value={text}
            onChange={e => setText(e.target.value.slice(0, MAX))}
            placeholder="Describe the issue in detail. For example: 'A large pothole at the junction has been growing for 2 weeks. Two-wheelers have fallen due to it and it's causing traffic jams during peak hours.'"
            style={{ width: '100%', minHeight: 140, padding: '14px 16px', backgroundColor: '#F8F9FA', border: `1.5px solid ${text ? BRAND : '#E5E7EB'}`, borderRadius: 14, fontSize: 14, color: '#111827', lineHeight: 1.6, resize: 'vertical', outline: 'none', fontFamily: 'Inter, sans-serif', boxSizing: 'border-box' }}
          />
          <div style={{ position: 'absolute', bottom: 10, right: 14, fontSize: 11, color: text.length > MAX * 0.8 ? '#E85D04' : '#9CA3AF' }}>{text.length}/{MAX}</div>
        </div>

        {/* Voice input */}
        <button style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '14px 16px', backgroundColor: '#F8F9FA', border: 'none', borderRadius: 14, cursor: 'pointer', marginBottom: 16 }}>
          <div style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: BRAND_LIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Mic size={18} color={BRAND} />
          </div>
          <div style={{ textAlign: 'left' }}>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#374151', margin: 0 }}>Voice to Text</p>
            <p style={{ fontSize: 12, color: '#9CA3AF', margin: 0 }}>Tap and speak in Hindi, Kannada, or English</p>
          </div>
        </button>

        {/* Example prompts */}
        <div style={{ backgroundColor: '#F8F9FA', borderRadius: 14, padding: '14px 16px' }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: '#374151', margin: '0 0 10px' }}>💡 Example descriptions</p>
          {[
            'Large pothole on main road, vehicles getting damaged',
            'Garbage not collected for 5 days, causing bad smell',
            'Streetlight broken for 2 weeks, very unsafe at night',
          ].map((ex, i) => (
            <button key={i} onClick={() => setText(ex)} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '8px 12px', marginBottom: i < 2 ? 6 : 0, backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 12, color: '#6B7280', cursor: 'pointer' }}>"{ex}"</button>
          ))}
        </div>
      </div>

      <div style={{ padding: '16px 20px 24px' }}>
        <PrimaryButton onClick={() => { reportDraft.description = text; navigate('/report/severity'); }} disabled={text.length < 10}>
          Next — Set Severity
        </PrimaryButton>
        {text.length < 10 && text.length > 0 && <p style={{ textAlign: 'center', fontSize: 12, color: '#E85D04', marginTop: 8 }}>Please add at least 10 characters</p>}
      </div>
    </div>
  );
}

// ─── Step 7: Severity Screen ───────────────────────────────────────
export function ReportSeverityScreen() {
  const navigate = useNavigate();
  const [severity, setSeverity] = useState<Severity | ''>(reportDraft.severity || '');

  const levels = [
    { key: 'low', label: 'Low', emoji: '🟡', desc: 'Minor inconvenience, not urgent', color: '#16A34A', bg: '#DCFCE7' },
    { key: 'medium', label: 'Medium', emoji: '🟠', desc: 'Needs attention within a week', color: '#D97706', bg: '#FEF3C7' },
    { key: 'high', label: 'High', emoji: '🔴', desc: 'Significant impact on daily life', color: '#E85D04', bg: '#FFF4E6' },
    { key: 'critical', label: 'Critical', emoji: '🚨', desc: 'Immediate safety hazard — urgent!', color: '#DC2626', bg: '#FFF0F0' },
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="Severity & Urgency" />
      <ProgressStepper current={7} total={8} />
      <div style={{ padding: '16px 20px 12px' }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: '#111827', margin: '0 0 4px' }}>How urgent is this?</h2>
        <p style={{ fontSize: 14, color: '#6B7280', margin: 0 }}>This helps authorities prioritize critical issues</p>
      </div>

      <div style={{ flex: 1, padding: '0 20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {levels.map(level => {
          const isSelected = severity === level.key;
          return (
            <div
              key={level.key}
              onClick={() => setSeverity(level.key as Severity)}
              style={{ padding: '16px 18px', borderRadius: 16, border: `2px solid ${isSelected ? level.color : '#F1F5F9'}`, backgroundColor: isSelected ? level.bg : '#F8F9FA', cursor: 'pointer', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: 16 }}
            >
              <span style={{ fontSize: 28, flexShrink: 0 }}>{level.emoji}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 16, fontWeight: 700, color: isSelected ? level.color : '#374151', margin: '0 0 4px' }}>{level.label}</p>
                <p style={{ fontSize: 13, color: '#6B7280', margin: 0 }}>{level.desc}</p>
              </div>
              <div style={{ width: 22, height: 22, borderRadius: 11, border: `2px solid ${isSelected ? level.color : '#E5E7EB'}`, backgroundColor: isSelected ? level.color : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {isSelected && <Check size={12} color="#fff" strokeWidth={3} />}
              </div>
            </div>
          );
        })}

        <div style={{ backgroundColor: '#F8F9FA', borderRadius: 14, padding: '14px 16px', marginTop: 4 }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <AlertTriangle size={16} color="#E85D04" style={{ marginTop: 1, flexShrink: 0 }} />
            <p style={{ fontSize: 13, color: '#6B7280', margin: 0, lineHeight: 1.5 }}>Critical issues are escalated automatically to senior officials and the ward commissioner is notified immediately.</p>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 20px 24px' }}>
        <PrimaryButton onClick={() => { reportDraft.severity = severity as Severity; navigate('/report/contact'); }} disabled={!severity}>Next — Contact Preferences</PrimaryButton>
      </div>
    </div>
  );
}

// ─── Step 8: Contact Preference Screen ────────────────────────────
export function ReportContactScreen() {
  const navigate = useNavigate();
  const [pref, setPref] = useState<'anonymous' | 'notification' | 'follow_up'>('notification');
  const [anonymous, setAnonymous] = useState(false);

  const options = [
    { key: 'notification', emoji: '🔔', title: 'Status Notifications', desc: 'Get notified when the status of this issue changes' },
    { key: 'follow_up', emoji: '📞', title: 'Follow-up Contact', desc: 'Allow authorities to contact you for more information' },
    { key: 'anonymous', emoji: '🕵️', title: 'Stay Anonymous', desc: 'Submit without any personal info linked to this report' },
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="Contact Preferences" />
      <ProgressStepper current={8} total={8} />
      <div style={{ padding: '16px 20px 12px' }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: '#111827', margin: '0 0 4px' }}>Stay in the loop</h2>
        <p style={{ fontSize: 14, color: '#6B7280', margin: 0 }}>Choose how you'd like to receive updates about this report</p>
      </div>

      <div style={{ flex: 1, padding: '0 20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {options.map(opt => {
          const isSelected = pref === opt.key;
          return (
            <div
              key={opt.key}
              onClick={() => setPref(opt.key as any)}
              style={{ padding: '16px 18px', borderRadius: 16, border: `2px solid ${isSelected ? BRAND : '#F1F5F9'}`, backgroundColor: isSelected ? BRAND_LIGHT : '#F8F9FA', cursor: 'pointer', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: 14 }}
            >
              <span style={{ fontSize: 28, flexShrink: 0 }}>{opt.emoji}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 15, fontWeight: 700, color: isSelected ? BRAND : '#374151', margin: '0 0 4px' }}>{opt.title}</p>
                <p style={{ fontSize: 13, color: '#6B7280', margin: 0 }}>{opt.desc}</p>
              </div>
              <div style={{ width: 22, height: 22, borderRadius: 11, border: `2px solid ${isSelected ? BRAND : '#E5E7EB'}`, backgroundColor: isSelected ? BRAND : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {isSelected && <Check size={12} color="#fff" strokeWidth={3} />}
              </div>
            </div>
          );
        })}

        <div style={{ backgroundColor: '#F8F9FA', borderRadius: 14, padding: '14px 16px' }}>
          <p style={{ fontSize: 13, color: '#6B7280', margin: 0, lineHeight: 1.5 }}>🔒 Your contact information is never shared with third parties. It is only used by municipal authorities to resolve your issue.</p>
        </div>
      </div>

      <div style={{ padding: '16px 20px 24px' }}>
        <PrimaryButton onClick={() => { reportDraft.contactPreference = pref; reportDraft.isAnonymous = pref === 'anonymous'; navigate('/report/review'); }}>
          Review Report →
        </PrimaryButton>
      </div>
    </div>
  );
}

// ─── Report Review Screen ──────────────────────────────────────────
export function ReportReviewScreen() {
  const navigate = useNavigate();
  const cat = reportDraft.category ? CATEGORY_CONFIG[reportDraft.category as Category] : null;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      <BackHeader title="Review Report" />
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        <div style={{ backgroundColor: '#fff', borderRadius: 20, overflow: 'hidden', marginBottom: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <div style={{ height: 120, position: 'relative' }}>
            <MapView dropPin dropX={reportDraft.mapX} dropY={reportDraft.mapY} interactive={false} height={120} />
          </div>
          <div style={{ padding: '16px 18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#9CA3AF', margin: 0, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Location</p>
              <button onClick={() => navigate('/report/pin')} style={{ fontSize: 12, color: BRAND, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>Edit</button>
            </div>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#111827', margin: 0 }}>MG Road, Bengaluru</p>
            <p style={{ fontSize: 12, color: '#9CA3AF', margin: '2px 0 0' }}>Near MG Road Metro · Ward 68, Koramangala</p>
          </div>
        </div>

        {[
          { label: 'Category', value: cat ? cat.label : 'Not set', path: '/report/category' },
          { label: 'Description', value: reportDraft.description || 'No description added', path: '/report/description', truncate: true },
          { label: 'Photos', value: '2 photos attached', path: '/report/photos' },
          { label: 'Severity', value: reportDraft.severity ? reportDraft.severity.charAt(0).toUpperCase() + reportDraft.severity.slice(1) : 'Not set', path: '/report/severity' },
          { label: 'Contact', value: reportDraft.contactPreference === 'anonymous' ? 'Anonymous submission' : reportDraft.contactPreference === 'notification' ? 'Status notifications enabled' : 'Follow-up contact allowed', path: '/report/contact' },
        ].map((row, i) => (
          <div key={i} style={{ backgroundColor: '#fff', borderRadius: 16, padding: '14px 18px', marginBottom: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#9CA3AF', margin: '0 0 4px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{row.label}</p>
                <p style={{ fontSize: 14, color: '#111827', margin: 0, lineHeight: 1.4, overflow: row.truncate ? 'hidden' : 'visible', display: row.truncate ? '-webkit-box' : 'block', WebkitLineClamp: row.truncate ? 2 : 'none', WebkitBoxOrient: row.truncate ? 'vertical' as any : 'unset' as any }}>
                  {row.value}
                </p>
              </div>
              <button onClick={() => navigate(row.path)} style={{ fontSize: 12, color: BRAND, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', marginLeft: 12, flexShrink: 0 }}>Edit</button>
            </div>
          </div>
        ))}

        <div style={{ backgroundColor: BRAND_LIGHT, borderRadius: 14, padding: '14px 16px', marginBottom: 16 }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <Clock size={16} color={BRAND} style={{ marginTop: 1, flexShrink: 0 }} />
            <p style={{ fontSize: 13, color: '#374151', margin: 0, lineHeight: 1.5 }}>Reports are usually assigned to authorities within <strong>24 hours</strong>. Critical issues may be escalated within <strong>2 hours</strong>.</p>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 20px 24px', backgroundColor: '#fff', borderTop: '1px solid #F1F5F9', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <PrimaryButton onClick={() => navigate('/report/submitting')}>Submit Report</PrimaryButton>
        <SecondaryButton onClick={() => navigate('/drafts/saved')}>Save as Draft</SecondaryButton>
      </div>
    </div>
  );
}

// ─── Submitting Loading Screen ─────────────────────────────────────
export function ReportSubmittingScreen() {
  const navigate = useNavigate();
  setTimeout(() => navigate('/report/success'), 2500);

  const steps = ['Uploading photos…', 'Geocoding location…', 'Registering issue…', 'Notifying ward officials…'];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', padding: '40px 32px', textAlign: 'center', gap: 24 }}>
      <div style={{ width: 96, height: 96, position: 'relative' }}>
        <div style={{ width: '100%', height: '100%', borderRadius: '50%', border: `4px solid ${BRAND}15`, position: 'absolute' }} />
        <div style={{ width: '100%', height: '100%', borderRadius: '50%', border: `4px solid transparent`, borderTopColor: BRAND, position: 'absolute', animation: 'spin 0.8s linear infinite' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <MapPin size={36} color={BRAND} />
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: '#111827', margin: '0 0 8px' }}>Submitting Your Report</h2>
        <p style={{ fontSize: 14, color: '#6B7280', margin: 0, lineHeight: 1.6 }}>Please wait while we register your issue with the municipal authorities</p>
      </div>

      <div style={{ width: '100%', backgroundColor: '#F8F9FA', borderRadius: 16, padding: '16px 20px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {steps.map((step, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: i < 2 ? BRAND : '#E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {i < 2 ? <Check size={11} color="#fff" strokeWidth={3} /> : <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#9CA3AF' }} />}
            </div>
            <span style={{ fontSize: 13, color: i < 2 ? '#374151' : '#9CA3AF', fontWeight: i < 2 ? 600 : 400 }}>{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Report Success Screen ─────────────────────────────────────────
export function ReportSuccessScreen() {
  const navigate = useNavigate();
  const issueId = 'CV-2024-0048';

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff', padding: '0 24px' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, textAlign: 'center' }}>
        <div style={{ width: 100, height: 100, borderRadius: 50, background: `linear-gradient(135deg, #DCFCE7 0%, #BBF7D0 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <Check size={48} color="#16A34A" strokeWidth={2.5} />
          <div style={{ position: 'absolute', inset: -8, borderRadius: 58, border: '2px solid #16A34A20' }} />
        </div>

        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#111827', margin: '0 0 8px' }}>Report Submitted!</h1>
          <p style={{ fontSize: 15, color: '#6B7280', margin: 0, lineHeight: 1.6 }}>Your civic issue has been registered. The ward authority has been notified.</p>
        </div>

        <div style={{ width: '100%', backgroundColor: BRAND_LIGHT, borderRadius: 18, padding: '18px 20px' }}>
          <p style={{ fontSize: 12, color: '#9CA3AF', margin: '0 0 4px', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>Issue Reference Number</p>
          <p style={{ fontSize: 26, fontWeight: 800, color: BRAND, margin: '0 0 12px', letterSpacing: '1px' }}>{issueId}</p>
          <p style={{ fontSize: 12, color: '#6B7280', margin: 0 }}>Save this number to track your report</p>
        </div>

        <div style={{ width: '100%', backgroundColor: '#F8F9FA', borderRadius: 16, padding: '16px 18px', textAlign: 'left' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#374151', margin: '0 0 10px' }}>What happens next?</p>
          {[
            { icon: '📋', text: 'Your issue will be reviewed within 24 hours' },
            { icon: '👤', text: 'A field officer will be assigned to your report' },
            { icon: '🔔', text: "You'll get notified at every status change" },
            { icon: '✅', text: 'Resolution expected within 7 working days' },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: i < 3 ? 10 : 0 }}>
              <span style={{ fontSize: 16 }}>{s.icon}</span>
              <p style={{ fontSize: 13, color: '#6B7280', margin: 0, lineHeight: 1.4 }}>{s.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ paddingBottom: 32, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <PrimaryButton onClick={() => navigate(`/issue/${issueId}`)}>View My Report</PrimaryButton>
        <SecondaryButton onClick={() => { resetDraft(); navigate('/map'); }}>Back to Map</SecondaryButton>
      </div>
    </div>
  );
}
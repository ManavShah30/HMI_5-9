import { Construction, Trash2, Droplets, CloudRain, Lightbulb, Waves, Shield, HelpCircle, MapPin } from 'lucide-react';
import { Category, IssueStatus } from '../data/mockData';
import { STATUS_CONFIG } from './shared';

interface MapPin {
  id: string;
  mapX: number; // percentage 0-100
  mapY: number; // percentage 0-100
  category: Category;
  status: IssueStatus;
  title?: string;
}

const CATEGORY_ICONS: Record<Category, any> = {
  roads: Construction, garbage: Trash2, water: Droplets, drainage: CloudRain,
  streetlights: Lightbulb, sewage: Waves, safety: Shield, other: HelpCircle,
};

function PinMarker({ category, status, small }: { category: Category; status: IssueStatus; small?: boolean }) {
  const cfg = STATUS_CONFIG[status];
  const Icon = CATEGORY_ICONS[category];
  const size = small ? 28 : 36;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25))' }}>
      <div style={{
        width: size, height: size, borderRadius: '50% 50% 50% 0', transform: 'rotate(-45deg)',
        backgroundColor: cfg.color, border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ transform: 'rotate(45deg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={small ? 12 : 15} color="#fff" />
        </div>
      </div>
    </div>
  );
}

interface MapViewProps {
  pins?: MapPin[];
  onPinClick?: (pin: MapPin) => void;
  dropPin?: boolean;
  dropX?: number;
  dropY?: number;
  onMapClick?: (x: number, y: number) => void;
  interactive?: boolean;
  height?: number | string;
}

export function MapView({ pins = [], onPinClick, dropPin, dropX = 50, dropY = 50, onMapClick, interactive = true, height = '100%' }: MapViewProps) {
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !onMapClick) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    onMapClick(x, y);
  };

  return (
    <div
      onClick={handleClick}
      style={{ position: 'relative', width: '100%', height, overflow: 'hidden', cursor: interactive && onMapClick ? 'crosshair' : 'default' }}
    >
      {/* SVG City Map */}
      <svg width="100%" height="100%" viewBox="0 0 390 500" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0 }}>
        {/* Base terrain */}
        <rect width="390" height="500" fill="#E8EAD3" />

        {/* Parks */}
        <rect x="210" y="210" width="70" height="80" fill="#C8DAB0" rx="4" />
        <rect x="10" y="360" width="55" height="50" fill="#C8DAB0" rx="4" />
        <rect x="300" y="330" width="60" height="65" fill="#C8DAB0" rx="4" />

        {/* Water body */}
        <ellipse cx="350" cy="60" rx="45" ry="35" fill="#A8C8E8" />
        <ellipse cx="358" cy="65" rx="38" ry="28" fill="#B8D4EE" />

        {/* Main horizontal roads */}
        <rect x="0" y="95" width="390" height="20" fill="#fff" opacity="0.9" />
        <rect x="0" y="195" width="390" height="20" fill="#fff" opacity="0.9" />
        <rect x="0" y="310" width="390" height="18" fill="#fff" opacity="0.9" />
        <rect x="0" y="420" width="390" height="16" fill="#fff" opacity="0.9" />

        {/* Main vertical roads */}
        <rect x="95" y="0" width="20" height="500" fill="#fff" opacity="0.9" />
        <rect x="195" y="0" width="20" height="500" fill="#fff" opacity="0.9" />
        <rect x="295" y="0" width="18" height="500" fill="#fff" opacity="0.9" />

        {/* Secondary horizontal roads */}
        <rect x="0" y="45" width="390" height="8" fill="#fff" opacity="0.55" />
        <rect x="0" y="150" width="390" height="8" fill="#fff" opacity="0.55" />
        <rect x="0" y="255" width="390" height="8" fill="#fff" opacity="0.55" />
        <rect x="0" y="365" width="390" height="8" fill="#fff" opacity="0.55" />
        <rect x="0" y="460" width="390" height="8" fill="#fff" opacity="0.55" />

        {/* Secondary vertical roads */}
        <rect x="45" y="0" width="8" height="500" fill="#fff" opacity="0.55" />
        <rect x="145" y="0" width="8" height="500" fill="#fff" opacity="0.55" />
        <rect x="245" y="0" width="8" height="500" fill="#fff" opacity="0.55" />
        <rect x="348" y="0" width="8" height="500" fill="#fff" opacity="0.55" />

        {/* City blocks */}
        <rect x="10" y="10" width="28" height="30" fill="#CCCAB8" rx="2" />
        <rect x="10" y="55" width="28" height="35" fill="#C8C6B4" rx="2" />
        <rect x="55" y="10" width="33" height="28" fill="#D0CEC0" rx="2" />
        <rect x="55" y="55" width="33" height="35" fill="#CAC8B6" rx="2" />

        <rect x="10" y="110" width="28" height="33" fill="#D2D0C2" rx="2" />
        <rect x="10" y="160" width="28" height="28" fill="#CECCC0" rx="2" />
        <rect x="55" y="110" width="33" height="33" fill="#CAC8BA" rx="2" />
        <rect x="55" y="160" width="33" height="28" fill="#D0CEC2" rx="2" />

        <rect x="120" y="10" width="68" height="28" fill="#D0CEC0" rx="2" />
        <rect x="120" y="55" width="68" height="33" fill="#CCCAB8" rx="2" />

        <rect x="120" y="110" width="30" height="33" fill="#CAC8B8" rx="2" />
        <rect x="158" y="110" width="30" height="33" fill="#D2D0C2" rx="2" />
        <rect x="120" y="160" width="68" height="28" fill="#CECCC0" rx="2" />

        <rect x="220" y="10" width="68" height="78" fill="#CAC8BA" rx="2" />
        <rect x="220" y="110" width="68" height="78" fill="#D0CEC2" rx="2" />

        <rect x="10" y="225" width="78" height="78" fill="#CCCAB8" rx="2" />
        <rect x="120" y="225" width="68" height="28" fill="#CAC8B8" rx="2" />
        <rect x="120" y="263" width="68" height="40" fill="#D2D0C2" rx="2" />

        <rect x="220" y="225" width="68" height="78" fill="#CECCC0" rx="2" />

        <rect x="10" y="328" width="78" height="25" fill="#D0CEC2" rx="2" />
        <rect x="120" y="328" width="68" height="25" fill="#CAC8BA" rx="2" />

        <rect x="10" y="378" width="28" height="35" fill="#CCCAB8" rx="2" />
        <rect x="10" y="440" width="28" height="30" fill="#C8C6B6" rx="2" />
        <rect x="55" y="378" width="33" height="35" fill="#D0CEC0" rx="2" />
        <rect x="55" y="440" width="33" height="30" fill="#CAC8B8" rx="2" />

        <rect x="120" y="378" width="68" height="35" fill="#D2D0C2" rx="2" />
        <rect x="120" y="440" width="68" height="30" fill="#CCCABA" rx="2" />

        <rect x="220" y="378" width="68" height="35" fill="#CECCC0" rx="2" />
        <rect x="220" y="440" width="68" height="30" fill="#C8C8B4" rx="2" />

        <rect x="315" y="120" width="68" height="78" fill="#D0CEC2" rx="2" />
        <rect x="315" y="225" width="68" height="78" fill="#CAC8B8" rx="2" />
        <rect x="315" y="378" width="68" height="35" fill="#CCCAB8" rx="2" />
        <rect x="315" y="440" width="68" height="30" fill="#D0CEC0" rx="2" />

        {/* Road dashes (center lines) */}
        {[10, 50, 90, 130, 170, 210, 250, 290, 330, 370].map(x => (
          <rect key={x} x={x} y="104" width="16" height="2" fill="#E8E6D8" opacity="0.8" />
        ))}
        {[10, 50, 90, 130, 170, 210, 250, 290, 330, 370].map(x => (
          <rect key={x} x={x} y="204" width="16" height="2" fill="#E8E6D8" opacity="0.8" />
        ))}

        {/* Street labels */}
        <text x="30" y="91" fontSize="7" fill="#888" fontWeight="500" fontFamily="Inter, sans-serif">Brigade Rd</text>
        <text x="130" y="191" fontSize="7" fill="#888" fontWeight="500" fontFamily="Inter, sans-serif">MG Road</text>
        <text x="103" y="40" fontSize="7" fill="#888" fontWeight="500" fontFamily="Inter, sans-serif" transform="rotate(90,103,40)">Church St</text>
        <text x="203" y="140" fontSize="7" fill="#888" fontWeight="500" fontFamily="Inter, sans-serif" transform="rotate(90,203,140)">Residency Rd</text>

        {/* Park labels */}
        <text x="226" y="255" fontSize="8" fill="#5a7a3a" fontWeight="600" fontFamily="Inter, sans-serif">Cubbon</text>
        <text x="230" y="265" fontSize="8" fill="#5a7a3a" fontWeight="600" fontFamily="Inter, sans-serif">Park</text>

        {/* Water label */}
        <text x="328" y="64" fontSize="7" fill="#5a8aac" fontWeight="500" fontFamily="Inter, sans-serif">Ulsoor</text>
        <text x="332" y="73" fontSize="7" fill="#5a8aac" fontWeight="500" fontFamily="Inter, sans-serif">Lake</text>
      </svg>

      {/* Issue Pins */}
      {pins.map(pin => (
        <div
          key={pin.id}
          onClick={e => { e.stopPropagation(); onPinClick?.(pin); }}
          style={{ position: 'absolute', left: `${pin.mapX}%`, top: `${pin.mapY}%`, transform: 'translate(-50%, -100%)', cursor: 'pointer', zIndex: 10 }}
        >
          <PinMarker category={pin.category} status={pin.status} />
        </div>
      ))}

      {/* Drop pin (for report flow) */}
      {dropPin && (
        <div style={{ position: 'absolute', left: `${dropX}%`, top: `${dropY}%`, transform: 'translate(-50%, -100%)', zIndex: 20, filter: 'drop-shadow(0 4px 8px rgba(0,86,210,0.4))' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: 44, height: 44, borderRadius: '50% 50% 50% 0', transform: 'rotate(-45deg)', backgroundColor: '#0056D2', border: '3px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ transform: 'rotate(45deg)' }}>
                <MapPin size={20} color="#fff" />
              </div>
            </div>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'rgba(0,86,210,0.3)', marginTop: 2 }} />
          </div>
        </div>
      )}

      {/* Pulse animation for drop pin */}
      {dropPin && (
        <div style={{ position: 'absolute', left: `${dropX}%`, top: `${dropY}%`, transform: 'translate(-50%, -50%)', zIndex: 9 }}>
          <style>{`
            @keyframes pulse-ring { 0% { transform: scale(0.3); opacity: 1; } 100% { transform: scale(2); opacity: 0; } }
          `}</style>
          <div style={{ width: 30, height: 30, borderRadius: '50%', backgroundColor: 'rgba(0,86,210,0.2)', animation: 'pulse-ring 1.5s ease-out infinite' }} />
        </div>
      )}
    </div>
  );
}

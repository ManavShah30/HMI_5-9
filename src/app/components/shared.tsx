import { ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, ChevronRight, AlertTriangle, Construction, Trash2, Droplets, CloudRain, Lightbulb, Waves, Shield, HelpCircle } from 'lucide-react';
import { Category, IssueStatus, Severity } from '../data/mockData';

// ─── Colors ──────────────────────────────────────────────────────
export const BRAND = '#0056D2';
export const BRAND_LIGHT = '#EEF4FF';
export const ALERT = '#E85D04';
export const ALERT_LIGHT = '#FFF4E6';
export const SUCCESS = '#16A34A';
export const SUCCESS_LIGHT = '#DCFCE7';
export const PURPLE = '#7C3AED';
export const PURPLE_LIGHT = '#F3EEFF';

// ─── Status config ────────────────────────────────────────────────
export const STATUS_CONFIG: Record<IssueStatus, { label: string; color: string; bg: string }> = {
  reported: { label: 'Reported', color: ALERT, bg: ALERT_LIGHT },
  assigned: { label: 'Assigned', color: BRAND, bg: BRAND_LIGHT },
  in_progress: { label: 'In Progress', color: PURPLE, bg: PURPLE_LIGHT },
  resolved: { label: 'Resolved', color: SUCCESS, bg: SUCCESS_LIGHT },
  rejected: { label: 'Rejected', color: '#64748B', bg: '#F1F5F9' },
  duplicate: { label: 'Duplicate', color: '#64748B', bg: '#F1F5F9' },
};

export const SEVERITY_CONFIG: Record<Severity, { label: string; color: string }> = {
  low: { label: 'Low', color: SUCCESS },
  medium: { label: 'Medium', color: '#D97706' },
  high: { label: 'High', color: ALERT },
  critical: { label: 'Critical', color: '#DC2626' },
};

export const CATEGORY_CONFIG: Record<Category, { label: string; Icon: any; color: string }> = {
  roads: { label: 'Roads', Icon: Construction, color: '#92400E' },
  garbage: { label: 'Garbage', Icon: Trash2, color: '#065F46' },
  water: { label: 'Water', Icon: Droplets, color: '#1D4ED8' },
  drainage: { label: 'Drainage', Icon: CloudRain, color: '#0369A1' },
  streetlights: { label: 'Streetlights', Icon: Lightbulb, color: '#D97706' },
  sewage: { label: 'Sewage', Icon: Waves, color: '#7C3AED' },
  safety: { label: 'Public Safety', Icon: Shield, color: '#DC2626' },
  other: { label: 'Other', Icon: HelpCircle, color: '#374151' },
};

// ─── StatusBadge ─────────────────────────────────────────────────
export function StatusBadge({ status, size = 'sm' }: { status: IssueStatus; size?: 'sm' | 'md' }) {
  const cfg = STATUS_CONFIG[status];
  const padding = size === 'sm' ? '2px 8px' : '4px 12px';
  const fontSize = size === 'sm' ? '11px' : '13px';
  return (
    <span style={{ backgroundColor: cfg.bg, color: cfg.color, padding, borderRadius: 20, fontSize, fontWeight: 600, letterSpacing: '0.01em', whiteSpace: 'nowrap' }}>
      {cfg.label}
    </span>
  );
}

// ─── SeverityBadge ───────────────────────────────────────────────
export function SeverityBadge({ severity }: { severity: Severity }) {
  const cfg = SEVERITY_CONFIG[severity];
  return (
    <span style={{ color: cfg.color, fontSize: 11, fontWeight: 600 }}>
      ● {cfg.label}
    </span>
  );
}

// ─── CategoryChip ────────────────────────────────────────────────
export function CategoryChip({ category }: { category: Category }) {
  const cfg = CATEGORY_CONFIG[category];
  const Icon = cfg.Icon;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, backgroundColor: '#F1F5F9', color: cfg.color, padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 500 }}>
      <Icon size={13} />
      {cfg.label}
    </span>
  );
}

// ─── BackHeader ──────────────────────────────────────────────────
export function BackHeader({ title, onBack, rightAction, rightLabel, onRight, transparent }: {
  title?: string;
  onBack?: () => void;
  rightAction?: ReactNode;
  rightLabel?: string;
  onRight?: () => void;
  transparent?: boolean;
}) {
  const navigate = useNavigate();
  const handleBack = onBack || (() => navigate(-1));
  return (
    <div style={{
      display: 'flex', alignItems: 'center', padding: '12px 16px',
      backgroundColor: transparent ? 'transparent' : '#fff',
      borderBottom: transparent ? 'none' : '1px solid #F1F5F9',
      minHeight: 56, gap: 8, flexShrink: 0
    }}>
      <button onClick={handleBack} style={{ width: 40, height: 40, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', background: transparent ? 'rgba(255,255,255,0.9)' : '#F8F9FA', border: 'none', cursor: 'pointer', flexShrink: 0 }}>
        <ArrowLeft size={20} color="#111827" />
      </button>
      {title && <h2 style={{ flex: 1, fontSize: 17, fontWeight: 600, color: '#111827', margin: 0 }}>{title}</h2>}
      {!title && <div style={{ flex: 1 }} />}
      {rightAction || (rightLabel && <button onClick={onRight} style={{ color: BRAND, fontSize: 14, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', padding: '8px 4px' }}>{rightLabel}</button>)}
    </div>
  );
}

// ─── ProgressStepper ─────────────────────────────────────────────
export function ProgressStepper({ current, total }: { current: number; total: number }) {
  return (
    <div style={{ padding: '12px 20px 0', flexShrink: 0 }}>
      <div style={{ display: 'flex', gap: 4, marginBottom: 6 }}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: i < current ? BRAND : '#E5E7EB', transition: 'background-color 0.3s' }} />
        ))}
      </div>
      <p style={{ fontSize: 12, color: '#9CA3AF', margin: 0 }}>Step {current} of {total}</p>
    </div>
  );
}

// ─── PrimaryButton ───────────────────────────────────────────────
export function PrimaryButton({ children, onClick, disabled, style }: { children: ReactNode; onClick?: () => void; disabled?: boolean; style?: React.CSSProperties }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: '100%', padding: '16px', backgroundColor: disabled ? '#CBD5E1' : BRAND,
        color: '#fff', border: 'none', borderRadius: 14, fontSize: 16, fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer', transition: 'all 0.2s', ...style
      }}
    >
      {children}
    </button>
  );
}

// ─── SecondaryButton ─────────────────────────────────────────────
export function SecondaryButton({ children, onClick, style }: { children: ReactNode; onClick?: () => void; style?: React.CSSProperties }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: '100%', padding: '14px', backgroundColor: '#fff',
        color: BRAND, border: `1.5px solid ${BRAND}`, borderRadius: 14, fontSize: 15, fontWeight: 600,
        cursor: 'pointer', transition: 'all 0.2s', ...style
      }}
    >
      {children}
    </button>
  );
}

// ─── IssueCard ───────────────────────────────────────────────────
export function IssueCard({ issue, onClick }: { issue: any; onClick?: () => void }) {
  const { Icon } = CATEGORY_CONFIG[issue.category as Category];
  const statusCfg = STATUS_CONFIG[issue.status as IssueStatus];
  return (
    <div onClick={onClick} style={{ background: '#fff', borderRadius: 16, padding: '16px', border: '1px solid #F1F5F9', cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon size={18} color={CATEGORY_CONFIG[issue.category as Category].color} />
          </div>
          <div>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#111827', margin: 0, lineHeight: 1.3 }}>{issue.title}</p>
            <p style={{ fontSize: 12, color: '#9CA3AF', margin: '2px 0 0', lineHeight: 1.3 }}>{issue.ward} · {issue.id}</p>
          </div>
        </div>
        <StatusBadge status={issue.status} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
        <span style={{ fontSize: 12, color: '#9CA3AF' }}>{new Date(issue.reportedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <SeverityBadge severity={issue.severity} />
        </div>
      </div>
    </div>
  );
}

// ─── EmptyState ──────────────────────────────────────────────────
export function EmptyState({ icon, title, subtitle, action, onAction }: { icon?: ReactNode; title: string; subtitle: string; action?: string; onAction?: () => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 32px', textAlign: 'center', gap: 12 }}>
      {icon && <div style={{ marginBottom: 8 }}>{icon}</div>}
      <h3 style={{ fontSize: 18, fontWeight: 700, color: '#111827', margin: 0 }}>{title}</h3>
      <p style={{ fontSize: 14, color: '#6B7280', margin: 0, lineHeight: 1.6 }}>{subtitle}</p>
      {action && onAction && (
        <button onClick={onAction} style={{ marginTop: 12, backgroundColor: BRAND, color: '#fff', border: 'none', borderRadius: 12, padding: '12px 24px', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>{action}</button>
      )}
    </div>
  );
}

// ─── LoadingDots ─────────────────────────────────────────────────
export function LoadingSpinner({ color = BRAND, size = 32 }: { color?: string; size?: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <div style={{ width: size, height: size, borderRadius: '50%', border: `3px solid #E5E7EB`, borderTopColor: color, animation: 'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  );
}

// ─── SectionTitle ────────────────────────────────────────────────
export function SectionTitle({ children, action, onAction }: { children: ReactNode; action?: string; onAction?: () => void }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
      <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111827', margin: 0 }}>{children}</h3>
      {action && <button onClick={onAction} style={{ fontSize: 13, color: BRAND, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>{action}</button>}
    </div>
  );
}

// ─── SettingsRow ─────────────────────────────────────────────────
export function SettingsRow({ icon, label, value, onClick, danger }: { icon: ReactNode; label: string; value?: string; onClick?: () => void; danger?: boolean }) {
  return (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px', cursor: onClick ? 'pointer' : 'default', borderBottom: '1px solid #F1F5F9' }}>
      <div style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: danger ? '#FFF0F0' : '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <p style={{ margin: 0, fontSize: 15, fontWeight: 500, color: danger ? '#DC2626' : '#111827' }}>{label}</p>
        {value && <p style={{ margin: '2px 0 0', fontSize: 13, color: '#9CA3AF' }}>{value}</p>}
      </div>
      {onClick && <ChevronRight size={18} color="#CBD5E1" />}
    </div>
  );
}

// ─── Toggle ──────────────────────────────────────────────────────
export function Toggle({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <div onClick={onToggle} style={{ width: 48, height: 28, borderRadius: 14, backgroundColor: enabled ? BRAND : '#CBD5E1', padding: 2, cursor: 'pointer', transition: 'all 0.2s', flexShrink: 0 }}>
      <div style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: '#fff', transform: enabled ? 'translateX(20px)' : 'translateX(0)', transition: 'transform 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
    </div>
  );
}

// ─── Chip ────────────────────────────────────────────────────────
export function Chip({ label, selected, onClick, color }: { label: string; selected?: boolean; onClick?: () => void; color?: string }) {
  return (
    <button onClick={onClick} style={{ padding: '8px 16px', borderRadius: 20, border: `1.5px solid ${selected ? (color || BRAND) : '#E5E7EB'}`, backgroundColor: selected ? (color ? color + '15' : BRAND_LIGHT) : '#fff', color: selected ? (color || BRAND) : '#6B7280', fontSize: 13, fontWeight: selected ? 600 : 400, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.15s' }}>
      {label}
    </button>
  );
}

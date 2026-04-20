import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import {
  Share2, ThumbsUp, MessageCircle, Clock, MapPin, ChevronRight,
  Check, AlertTriangle, Copy, ExternalLink, Edit2, Send, Star,
  FileText, Flag, X, ArrowLeft
} from 'lucide-react';
import { MapView } from '../components/MapView';
import { MOCK_ISSUES, MY_REPORTS, DRAFT_ISSUE, IssueStatus } from '../data/mockData';
import {
  BRAND, BRAND_LIGHT, ALERT, ALERT_LIGHT, SUCCESS, SUCCESS_LIGHT,
  BackHeader, StatusBadge, CategoryChip, SeverityBadge, IssueCard,
  EmptyState, STATUS_CONFIG, CATEGORY_CONFIG, SEVERITY_CONFIG, PrimaryButton, SecondaryButton
} from '../components/shared';

// ─── My Reports Screen ─────────────────────────────────────────────
export function MyReportsScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'open' | 'in_progress' | 'resolved' | 'rejected'>('open');

  const tabIssues: Record<string, any[]> = {
    open: MOCK_ISSUES.filter(i => i.status === 'reported' || i.status === 'assigned'),
    in_progress: MOCK_ISSUES.filter(i => i.status === 'in_progress'),
    resolved: MOCK_ISSUES.filter(i => i.status === 'resolved'),
    rejected: MOCK_ISSUES.filter(i => i.status === 'rejected' || i.status === 'duplicate'),
  };

  const tabs = [
    { key: 'open', label: 'Open', count: tabIssues.open.length, color: ALERT },
    { key: 'in_progress', label: 'In Progress', count: tabIssues.in_progress.length, color: '#7C3AED' },
    { key: 'resolved', label: 'Resolved', count: tabIssues.resolved.length, color: SUCCESS },
    { key: 'rejected', label: 'Rejected', count: tabIssues.rejected.length, color: '#9CA3AF' },
  ];

  const current = tabIssues[activeTab];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      {/* Header */}
      <div style={{ backgroundColor: BRAND, padding: '20px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#fff', margin: 0 }}>My Reports</h1>
          <div style={{ backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20, padding: '4px 12px' }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>6 Total</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 0, marginBottom: -1 }}>
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              style={{ flex: 1, padding: '10px 4px', background: 'none', border: 'none', cursor: 'pointer', borderBottom: `3px solid ${activeTab === tab.key ? '#fff' : 'transparent'}`, transition: 'border-color 0.2s' }}
            >
              <span style={{ fontSize: 11, fontWeight: 700, color: activeTab === tab.key ? '#fff' : 'rgba(255,255,255,0.55)', letterSpacing: '0.01em', display: 'block' }}>{tab.label}</span>
              <span style={{ fontSize: 13, fontWeight: 800, color: activeTab === tab.key ? '#fff' : 'rgba(255,255,255,0.55)', display: 'block', marginTop: 1 }}>{tab.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        {current.length === 0 ? (
          <div style={{ paddingTop: 40, textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#111827', margin: '0 0 8px' }}>No {activeTab.replace('_', ' ')} reports</h3>
            <p style={{ fontSize: 14, color: '#6B7280', margin: '0 0 20px' }}>
              {activeTab === 'open' ? "You haven't submitted any new reports yet." : `No reports with ${activeTab.replace('_', ' ')} status.`}
            </p>
            {activeTab === 'open' && (
              <button onClick={() => navigate('/report/start')} style={{ backgroundColor: BRAND, color: '#fff', border: 'none', borderRadius: 12, padding: '12px 24px', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>Report an Issue</button>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {current.map(issue => (
              <IssueCard key={issue.id} issue={issue} onClick={() => navigate(`/issue/${issue.id}`)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── My Reports Empty State Screen ─────────────────────────────────
export function MyReportsEmptyScreen() {
  const navigate = useNavigate();
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="My Reports" />
      <EmptyState
        icon={<div style={{ fontSize: 64 }}>📋</div>}
        title="No Reports Yet"
        subtitle="You haven't submitted any civic issues yet. Tap the button below to report your first issue and help make your city better."
        action="Report Your First Issue"
        onAction={() => navigate('/report/start')}
      />
    </div>
  );
}

// ─── Issue Detail Screen ───────────────────────────────────────────
export function IssueDetailScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const issue = MOCK_ISSUES.find(i => i.id === id) || MOCK_ISSUES[0];
  const [upvoted, setUpvoted] = useState(issue.hasUpvoted);
  const [upvoteCount, setUpvoteCount] = useState(issue.upvotes);
  const catCfg = CATEGORY_CONFIG[issue.category];
  const Icon = catCfg.Icon;

  const handleUpvote = () => {
    setUpvoted(!upvoted);
    setUpvoteCount(upvoted ? upvoteCount - 1 : upvoteCount + 1);
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      {/* Map header */}
      <div style={{ height: 180, position: 'relative', flexShrink: 0 }}>
        <MapView
          pins={[{ id: issue.id, mapX: issue.mapX, mapY: issue.mapY, category: issue.category, status: issue.status }]}
          interactive={false}
          height={180}
        />
        <div style={{ position: 'absolute', top: 12, left: 12 }}>
          <button onClick={() => navigate(-1)} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.9)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.12)' }}>
            <ArrowLeft size={20} color="#111827" />
          </button>
        </div>
        <div style={{ position: 'absolute', top: 12, right: 12 }}>
          <button onClick={() => navigate(`/issue/${issue.id}/share`)} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.9)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.12)' }}>
            <Share2 size={18} color="#374151" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ backgroundColor: '#fff', padding: '20px 20px 16px', borderBottom: '1px solid #F1F5F9' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
            <StatusBadge status={issue.status} size="md" />
            <CategoryChip category={issue.category} />
            <SeverityBadge severity={issue.severity} />
          </div>
          <h1 style={{ fontSize: 20, fontWeight: 800, color: '#111827', margin: '0 0 8px', lineHeight: 1.3 }}>{issue.title}</h1>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6, marginBottom: 6 }}>
            <MapPin size={14} color="#9CA3AF" style={{ marginTop: 2, flexShrink: 0 }} />
            <p style={{ fontSize: 13, color: '#6B7280', margin: 0, lineHeight: 1.4 }}>{issue.address}</p>
          </div>
          <p style={{ fontSize: 12, color: '#9CA3AF', margin: 0 }}>📍 {issue.landmark} · {issue.id}</p>
        </div>

        {/* Description */}
        <div style={{ backgroundColor: '#fff', padding: '16px 20px', borderBottom: '1px solid #F1F5F9', marginTop: 8 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: '#9CA3AF', margin: '0 0 8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Description</p>
          <p style={{ fontSize: 14, color: '#374151', margin: 0, lineHeight: 1.6 }}>{issue.description}</p>
        </div>

        {/* Assignment */}
        <div style={{ backgroundColor: '#fff', padding: '16px 20px', borderBottom: '1px solid #F1F5F9', marginTop: 8 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: '#9CA3AF', margin: '0 0 12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Assigned Authority</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: BRAND_LIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <span style={{ fontSize: 16 }}>🏛️</span>
            </div>
            <div>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: 0 }}>{issue.assignedTo || 'Awaiting Assignment'}</p>
              <p style={{ fontSize: 12, color: '#9CA3AF', margin: '2px 0 0' }}>{issue.department}</p>
            </div>
          </div>
          {issue.estimatedResolution && (
            <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8, backgroundColor: '#F8F9FA', borderRadius: 10, padding: '10px 14px' }}>
              <Clock size={14} color="#D97706" />
              <span style={{ fontSize: 13, color: '#6B7280' }}>Expected resolution by {new Date(issue.estimatedResolution).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
          )}
        </div>

        {/* Timeline preview */}
        <div onClick={() => navigate(`/issue/${issue.id}/timeline`)} style={{ backgroundColor: '#fff', padding: '16px 20px', borderBottom: '1px solid #F1F5F9', marginTop: 8, cursor: 'pointer' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#9CA3AF', margin: 0, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Status Timeline</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 12, color: BRAND, fontWeight: 600 }}>Full Timeline</span>
              <ChevronRight size={14} color={BRAND} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 0 }}>
            {issue.timeline.map((step, i) => {
              const cfg = STATUS_CONFIG[step.status];
              return (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                  {i < issue.timeline.length - 1 && <div style={{ position: 'absolute', top: 14, left: '50%', width: '100%', height: 2, backgroundColor: step.completed ? BRAND : '#E5E7EB', zIndex: 0 }} />}
                  <div style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: step.completed ? BRAND : '#E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1, border: '2px solid #fff' }}>
                    {step.completed ? <Check size={13} color="#fff" strokeWidth={3} /> : <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#9CA3AF' }} />}
                  </div>
                  <p style={{ fontSize: 9, color: step.completed ? BRAND : '#9CA3AF', fontWeight: 600, margin: '6px 0 0', textAlign: 'center', lineHeight: 1.2 }}>{step.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Comments preview */}
        <div onClick={() => navigate(`/issue/${issue.id}/comments`)} style={{ backgroundColor: '#fff', padding: '16px 20px', marginTop: 8, cursor: 'pointer', borderBottom: '1px solid #F1F5F9' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#9CA3AF', margin: 0, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Comments & Updates</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 12, color: BRAND, fontWeight: 600 }}>View All ({issue.comments.length})</span>
              <ChevronRight size={14} color={BRAND} />
            </div>
          </div>
          {issue.comments.length === 0 ? (
            <p style={{ fontSize: 13, color: '#9CA3AF', margin: 0 }}>No comments yet. Be the first to add a note.</p>
          ) : (
            issue.comments.slice(0, 1).map(comment => (
              <div key={comment.id} style={{ display: 'flex', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: comment.isAuthority ? BRAND_LIGHT : '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: comment.isAuthority ? BRAND : '#374151' }}>{comment.avatar}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#111827' }}>{comment.author}</span>
                    {comment.isAuthority && <span style={{ fontSize: 10, backgroundColor: BRAND_LIGHT, color: BRAND, padding: '2px 6px', borderRadius: 8, fontWeight: 700 }}>Official</span>}
                  </div>
                  <p style={{ fontSize: 13, color: '#6B7280', margin: '3px 0 0', lineHeight: 1.4 }}>{comment.text}</p>
                  <p style={{ fontSize: 11, color: '#9CA3AF', margin: '4px 0 0' }}>{comment.timestamp}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Action bar */}
        <div style={{ backgroundColor: '#fff', padding: '16px 20px', marginTop: 8, display: 'flex', gap: 10 }}>
          <button
            onClick={handleUpvote}
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '12px', borderRadius: 14, border: `1.5px solid ${upvoted ? SUCCESS : '#E5E7EB'}`, backgroundColor: upvoted ? SUCCESS_LIGHT : '#F8F9FA', cursor: 'pointer' }}
          >
            <ThumbsUp size={16} color={upvoted ? SUCCESS : '#6B7280'} />
            <span style={{ fontSize: 14, fontWeight: 600, color: upvoted ? SUCCESS : '#6B7280' }}>{upvoteCount} Support</span>
          </button>
          <button
            onClick={() => navigate(`/issue/${issue.id}/comments`)}
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '12px', borderRadius: 14, border: '1.5px solid #E5E7EB', backgroundColor: '#F8F9FA', cursor: 'pointer' }}
          >
            <MessageCircle size={16} color="#6B7280" />
            <span style={{ fontSize: 14, fontWeight: 600, color: '#6B7280' }}>Comment</span>
          </button>
          <button
            onClick={() => navigate(`/issue/${issue.id}/share`)}
            style={{ width: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px', borderRadius: 14, border: '1.5px solid #E5E7EB', backgroundColor: '#F8F9FA', cursor: 'pointer' }}
          >
            <Share2 size={16} color="#6B7280" />
          </button>
        </div>

        {/* Resolved state CTA */}
        {issue.status === 'resolved' && (
          <div style={{ margin: '8px 20px 20px', backgroundColor: SUCCESS_LIGHT, borderRadius: 16, padding: '16px 18px' }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#166534', margin: '0 0 10px' }}>🎉 This issue has been resolved!</p>
            <button onClick={() => navigate(`/issue/${issue.id}/resolved`)} style={{ fontSize: 13, color: SUCCESS, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Rate the resolution quality →</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Issue Status Timeline Screen ──────────────────────────────────
export function IssueTimelineScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const issue = MOCK_ISSUES.find(i => i.id === id) || MOCK_ISSUES[0];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      <BackHeader title="Status Timeline" />
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #F1F5F9', backgroundColor: '#fff' }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: '#111827', margin: '0 0 4px' }}>{issue.title}</h2>
        <p style={{ fontSize: 12, color: '#9CA3AF', margin: 0 }}>{issue.id} · {issue.ward}</p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 20px' }}>
        {issue.timeline.map((step, i) => {
          const cfg = STATUS_CONFIG[step.status];
          return (
            <div key={i} style={{ display: 'flex', gap: 16, marginBottom: i < issue.timeline.length - 1 ? 0 : 0 }}>
              {/* Timeline indicator */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                <div style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: step.completed ? cfg.color : '#E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `3px solid ${step.completed ? cfg.color + '30' : '#F1F5F9'}` }}>
                  {step.completed ? <Check size={16} color="#fff" strokeWidth={3} /> : <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#CBD5E1' }} />}
                </div>
                {i < issue.timeline.length - 1 && <div style={{ width: 2, flex: 1, minHeight: 40, backgroundColor: step.completed ? cfg.color + '40' : '#E5E7EB', margin: '4px 0' }} />}
              </div>

              {/* Content */}
              <div style={{ flex: 1, paddingBottom: i < issue.timeline.length - 1 ? 20 : 0 }}>
                <div style={{ backgroundColor: step.completed ? '#fff' : '#F8F9FA', borderRadius: 14, padding: '14px 16px', border: `1px solid ${step.completed ? cfg.color + '20' : '#F1F5F9'}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: step.completed ? cfg.color : '#9CA3AF' }}>{step.label}</span>
                    <span style={{ fontSize: 11, color: '#9CA3AF', textAlign: 'right', lineHeight: 1.3 }}>{step.timestamp}</span>
                  </div>
                  <p style={{ fontSize: 13, color: step.completed ? '#374151' : '#9CA3AF', margin: '0 0 8px', lineHeight: 1.5 }}>{step.note}</p>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <span style={{ fontSize: 11, color: '#9CA3AF' }}>By:</span>
                      <span style={{ fontSize: 11, fontWeight: 600, color: '#374151' }}>{step.by}</span>
                    </div>
                    {step.department !== '-' && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <span style={{ fontSize: 11, color: '#9CA3AF' }}>Dept:</span>
                        <span style={{ fontSize: 11, fontWeight: 600, color: '#374151' }}>{step.department}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Issue Comments Screen ─────────────────────────────────────────
export function IssueCommentsScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const issue = MOCK_ISSUES.find(i => i.id === id) || MOCK_ISSUES[0];
  const [newComment, setNewComment] = useState('');

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      <BackHeader title="Comments & Updates" />
      <div style={{ padding: '12px 20px', backgroundColor: '#fff', borderBottom: '1px solid #F1F5F9' }}>
        <p style={{ fontSize: 13, color: '#6B7280', margin: 0 }}>{issue.title} · {issue.id}</p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        {issue.comments.length === 0 ? (
          <div style={{ textAlign: 'center', paddingTop: 40 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>💬</div>
            <p style={{ fontSize: 15, fontWeight: 700, color: '#111827', margin: '0 0 6px' }}>No comments yet</p>
            <p style={{ fontSize: 13, color: '#9CA3AF', margin: 0 }}>Be the first to add a comment or update</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {issue.comments.map(comment => (
              <div key={comment.id} style={{ backgroundColor: '#fff', borderRadius: 14, padding: '14px 16px', boxShadow: '0 1px 4px rgba(0,0,0,0.05)', border: comment.isAuthority ? `1px solid ${BRAND_LIGHT}` : '1px solid #F1F5F9' }}>
                {comment.isAuthority && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10, padding: '6px 10px', backgroundColor: BRAND_LIGHT, borderRadius: 8 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: BRAND }}>🏛️ Official Response from Municipality</span>
                  </div>
                )}
                <div style={{ display: 'flex', gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: comment.isAuthority ? BRAND_LIGHT : '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: comment.isAuthority ? BRAND : '#374151' }}>{comment.avatar}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: '#111827' }}>{comment.author}</span>
                      <span style={{ fontSize: 11, color: '#9CA3AF' }}>{comment.timestamp}</span>
                    </div>
                    <p style={{ fontSize: 14, color: '#374151', margin: 0, lineHeight: 1.5 }}>{comment.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Comment input */}
      <div style={{ padding: '12px 16px 24px', backgroundColor: '#fff', borderTop: '1px solid #F1F5F9' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
          <div style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: BRAND_LIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: BRAND }}>A</span>
          </div>
          <div style={{ flex: 1, backgroundColor: '#F8F9FA', borderRadius: 14, padding: '10px 14px', border: `1.5px solid ${newComment ? BRAND : '#E5E7EB'}` }}>
            <textarea
              value={newComment}
              onChange={e => setNewComment(e.target.value)}
              placeholder="Add a comment or update..."
              rows={1}
              style={{ width: '100%', border: 'none', background: 'none', fontSize: 14, color: '#111827', resize: 'none', outline: 'none', fontFamily: 'Inter, sans-serif', lineHeight: 1.5 }}
            />
          </div>
          <button
            onClick={() => setNewComment('')}
            disabled={!newComment}
            style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: newComment ? BRAND : '#E5E7EB', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: newComment ? 'pointer' : 'not-allowed', flexShrink: 0 }}
          >
            <Send size={16} color="#fff" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Upvote / Community Support Screen ─────────────────────────────
export function UpvoteScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const issue = MOCK_ISSUES.find(i => i.id === id) || MOCK_ISSUES[0];
  const [upvoted, setUpvoted] = useState(issue.hasUpvoted);
  const [count, setCount] = useState(issue.upvotes);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      <BackHeader title="Community Support" />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ backgroundColor: '#fff', padding: '24px 20px', textAlign: 'center', borderBottom: '1px solid #F1F5F9', marginBottom: 8 }}>
          <div style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: upvoted ? SUCCESS_LIGHT : '#F1F5F9', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}>
            <ThumbsUp size={36} color={upvoted ? '#16A34A' : '#9CA3AF'} />
          </div>
          <h2 style={{ fontSize: 36, fontWeight: 800, color: upvoted ? '#16A34A' : '#111827', margin: '0 0 6px' }}>{count}</h2>
          <p style={{ fontSize: 15, color: '#6B7280', margin: '0 0 20px' }}>citizens support this issue</p>
          <button
            onClick={() => { setUpvoted(!upvoted); setCount(upvoted ? count - 1 : count + 1); }}
            style={{ padding: '14px 40px', borderRadius: 14, backgroundColor: upvoted ? SUCCESS_LIGHT : BRAND, border: upvoted ? `2px solid #16A34A` : 'none', color: upvoted ? '#16A34A' : '#fff', fontSize: 15, fontWeight: 700, cursor: 'pointer' }}
          >
            {upvoted ? '✓ You Supported This' : '👍 Support This Issue'}
          </button>
        </div>

        <div style={{ backgroundColor: '#fff', padding: '20px', margin: '0 0 8px' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#374151', margin: '0 0 14px' }}>Why upvotes matter</p>
          {[
            { icon: '📊', text: 'Issues with more support get prioritized by authorities' },
            { icon: '🔔', text: 'High-support issues trigger alerts to ward commissioners' },
            { icon: '🏘️', text: 'Shows authorities this problem affects many people' },
          ].map((p, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: i < 2 ? 12 : 0 }}>
              <span style={{ fontSize: 20 }}>{p.icon}</span>
              <p style={{ fontSize: 13, color: '#6B7280', margin: 0, lineHeight: 1.5 }}>{p.text}</p>
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: '#fff', padding: '20px' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#374151', margin: '0 0 14px' }}>Ward activity</p>
          <div style={{ display: 'flex', justifyContent: 'space-around' }}>
            {[{ label: 'Supporters', value: count }, { label: 'Ward', value: issue.wardNumber }, { label: 'Days Open', value: '6' }].map((stat, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <p style={{ fontSize: 22, fontWeight: 800, color: BRAND, margin: '0 0 4px' }}>{stat.value}</p>
                <p style={{ fontSize: 12, color: '#9CA3AF', margin: 0 }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Share Issue Screen ─────────────────────────────────────────────
export function ShareIssueScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const issue = MOCK_ISSUES.find(i => i.id === id) || MOCK_ISSUES[0];
  const [copied, setCopied] = useState(false);

  const shareUrl = `https://civicvoice.in/issue/${issue.id}`;

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const options = [
    { emoji: '💬', label: 'WhatsApp', color: '#25D366', bg: '#F0FFF4' },
    { emoji: '🐦', label: 'Twitter/X', color: '#1DA1F2', bg: '#EFF6FF' },
    { emoji: '📘', label: 'Facebook', color: '#1877F2', bg: '#EFF6FF' },
    { emoji: '📱', label: 'SMS', color: '#374151', bg: '#F8F9FA' },
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      <BackHeader title="Share Issue" />

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        {/* Preview card */}
        <div style={{ backgroundColor: '#fff', borderRadius: 18, padding: '16px 18px', marginBottom: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <StatusBadge status={issue.status} />
          <h3 style={{ fontSize: 16, fontWeight: 700, color: '#111827', margin: '10px 0 6px' }}>{issue.title}</h3>
          <p style={{ fontSize: 13, color: '#6B7280', margin: '0 0 8px' }}>📍 {issue.address}</p>
          <p style={{ fontSize: 12, color: '#9CA3AF', margin: 0 }}>{issue.id} · {issue.upvotes} supporters · Reported {new Date(issue.reportedAt).toLocaleDateString('en-IN')}</p>
        </div>

        {/* Copy link */}
        <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: '14px 16px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10, border: `1.5px solid ${copied ? '#16A34A' : '#E5E7EB'}`, transition: 'all 0.2s' }}>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <p style={{ fontSize: 11, color: '#9CA3AF', margin: '0 0 2px' }}>Issue Link</p>
            <p style={{ fontSize: 13, color: '#374151', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{shareUrl}</p>
          </div>
          <button onClick={handleCopy} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 10, backgroundColor: copied ? '#DCFCE7' : '#F1F5F9', border: 'none', cursor: 'pointer' }}>
            {copied ? <Check size={14} color="#16A34A" /> : <Copy size={14} color="#374151" />}
            <span style={{ fontSize: 12, fontWeight: 600, color: copied ? '#16A34A' : '#374151' }}>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>

        {/* Share options */}
        <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: '16px 18px' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#374151', margin: '0 0 14px' }}>Share via</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {options.map(opt => (
              <button key={opt.label} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px', backgroundColor: opt.bg, border: 'none', borderRadius: 14, cursor: 'pointer' }}>
                <span style={{ fontSize: 22 }}>{opt.emoji}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: opt.color }}>{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 16, backgroundColor: '#fff', borderRadius: 16, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <ExternalLink size={16} color={BRAND} />
          <p style={{ fontSize: 13, color: '#374151', margin: 0 }}>Sharing helps build community pressure for faster resolution</p>
        </div>
      </div>
    </div>
  );
}

// ─── Edit Draft Screen ─────────────────────────────────────────────
export function EditDraftScreen() {
  const navigate = useNavigate();
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="Continue Draft" />
      <div style={{ padding: '20px', borderBottom: '1px solid #F1F5F9' }}>
        <div style={{ backgroundColor: ALERT_LIGHT, borderRadius: 14, padding: '14px 16px', display: 'flex', gap: 10 }}>
          <Edit2 size={16} color={ALERT} style={{ flexShrink: 0, marginTop: 1 }} />
          <p style={{ fontSize: 13, color: '#92400E', margin: 0, lineHeight: 1.5 }}>You have an unfinished report. Continue from where you left off or start fresh.</p>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: '#111827', margin: '0 0 16px' }}>Draft Summary</h3>
        {[
          { label: 'Category', value: 'Garbage', completed: true },
          { label: 'Location', value: DRAFT_ISSUE.location, completed: true },
          { label: 'Ward', value: DRAFT_ISSUE.ward, completed: true },
          { label: 'Photos', value: '1 photo added', completed: true },
          { label: 'Description', value: DRAFT_ISSUE.description, completed: false },
          { label: 'Severity', value: 'Not set', completed: false },
          { label: 'Contact Preference', value: 'Not set', completed: false },
        ].map((row, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: i < 6 ? '1px solid #F8F9FA' : 'none' }}>
            <div style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: row.completed ? '#DCFCE7' : '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {row.completed ? <Check size={13} color="#16A34A" strokeWidth={3} /> : <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#CBD5E1' }} />}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 12, color: '#9CA3AF', margin: 0 }}>{row.label}</p>
              <p style={{ fontSize: 14, fontWeight: 500, color: row.completed ? '#111827' : '#9CA3AF', margin: '2px 0 0' }}>{row.value}</p>
            </div>
          </div>
        ))}
        <div style={{ marginTop: 8, backgroundColor: '#F8F9FA', borderRadius: 12, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Clock size={14} color="#9CA3AF" />
          <p style={{ fontSize: 12, color: '#9CA3AF', margin: 0 }}>Draft saved 2 days ago</p>
        </div>
      </div>
      <div style={{ padding: '16px 20px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <PrimaryButton onClick={() => navigate('/report/description')}>Continue from Step 5</PrimaryButton>
        <SecondaryButton onClick={() => { resetDraft(); navigate('/report/start'); }}>Start Fresh Report</SecondaryButton>
      </div>
    </div>
  );
}

// ─── Draft Saved Screen ─────────────────────────────────────────────
export function DraftSavedScreen() {
  const navigate = useNavigate();
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', padding: '40px 28px', textAlign: 'center', gap: 20 }}>
      <div style={{ width: 90, height: 90, borderRadius: 45, backgroundColor: '#FFF4E6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <FileText size={40} color={ALERT} />
      </div>
      <div>
        <h2 style={{ fontSize: 24, fontWeight: 800, color: '#111827', margin: '0 0 8px' }}>Draft Saved!</h2>
        <p style={{ fontSize: 15, color: '#6B7280', margin: 0, lineHeight: 1.6 }}>Your report has been saved as a draft. You can continue anytime from "My Reports" or the Report screen.</p>
      </div>
      <div style={{ width: '100%', backgroundColor: '#F8F9FA', borderRadius: 16, padding: '16px 18px' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <Clock size={16} color="#9CA3AF" style={{ marginTop: 1, flexShrink: 0 }} />
          <p style={{ fontSize: 13, color: '#6B7280', margin: 0, lineHeight: 1.5 }}>Drafts are kept for 30 days. You have completed 4 of 8 steps.</p>
        </div>
      </div>
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <PrimaryButton onClick={() => navigate('/report/description')}>Continue Editing</PrimaryButton>
        <SecondaryButton onClick={() => navigate('/map')}>Go to Map</SecondaryButton>
      </div>
    </div>
  );
}

// ─── Issue Resolved / Closed Screen ────────────────────────────────
export function IssueResolvedScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const issue = MOCK_ISSUES.find(i => i.id === id) || MOCK_ISSUES[3];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="Issue Resolved" />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px 24px', textAlign: 'center', gap: 20 }}>
        <div style={{ width: 100, height: 100, borderRadius: 50, background: `linear-gradient(135deg, #DCFCE7 0%, #A7F3D0 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Check size={50} color="#16A34A" strokeWidth={2.5} />
        </div>

        <div>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: '#16A34A', margin: '0 0 8px' }}>Issue Resolved! 🎉</h2>
          <p style={{ fontSize: 15, color: '#6B7280', margin: 0, lineHeight: 1.6 }}>Your report has been successfully resolved by the municipal authority. Thank you for contributing to a better city!</p>
        </div>

        <div style={{ width: '100%', backgroundColor: '#F8F9FA', borderRadius: 16, padding: '16px 18px' }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: '#374151', margin: '0 0 10px' }}>{issue.title}</h3>
          {[
            { label: 'Resolved by', value: issue.assignedTo },
            { label: 'Department', value: issue.department },
            { label: 'Resolved on', value: issue.resolvedAt ? new Date(issue.resolvedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : 'N/A' },
          ].map((row, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < 2 ? '1px solid #E5E7EB' : 'none' }}>
              <span style={{ fontSize: 13, color: '#9CA3AF' }}>{row.label}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#374151' }}>{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '0 24px 32px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <PrimaryButton onClick={() => navigate(`/issue/${issue.id}/feedback`)}>Rate the Resolution</PrimaryButton>
        <SecondaryButton onClick={() => navigate('/map')}>Back to Map</SecondaryButton>
      </div>
    </div>
  );
}

// ─── Feedback Screen ───────────────────────────────────────────────
export function FeedbackScreen() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="Rate Resolution" />
      <div style={{ flex: 1, padding: '24px 24px', overflowY: 'auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: '#111827', margin: '0 0 8px' }}>How satisfied are you?</h2>
          <p style={{ fontSize: 14, color: '#6B7280', margin: 0 }}>Your feedback helps us improve the resolution quality</p>
        </div>

        {/* Star rating */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 28 }}>
          {[1, 2, 3, 4, 5].map(i => (
            <button key={i} onClick={() => setRating(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
              <Star size={40} color={i <= rating ? '#F59E0B' : '#E5E7EB'} fill={i <= rating ? '#F59E0B' : 'none'} />
            </button>
          ))}
        </div>

        {rating > 0 && (
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <p style={{ fontSize: 16, fontWeight: 700, color: rating >= 4 ? '#16A34A' : rating >= 3 ? '#D97706' : '#E85D04', margin: 0 }}>
              {rating === 5 ? 'Excellent!' : rating === 4 ? 'Good' : rating === 3 ? 'Okay' : rating === 2 ? 'Poor' : 'Very Poor'}
            </p>
          </div>
        )}

        {/* Quick feedback chips */}
        <div style={{ marginBottom: 20 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#374151', margin: '0 0 10px' }}>What went well?</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {['Quick response', 'Good quality work', 'Friendly officials', 'Clear communication', 'Issue fully fixed'].map(tag => (
              <button key={tag} style={{ padding: '8px 14px', borderRadius: 20, border: '1.5px solid #E5E7EB', backgroundColor: '#F8F9FA', fontSize: 12, color: '#374151', cursor: 'pointer' }}>{tag}</button>
            ))}
          </div>
        </div>

        {/* Comment */}
        <div style={{ marginBottom: 20 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#374151', margin: '0 0 8px' }}>Additional Comments (Optional)</p>
          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder="Share your experience with the resolution process..."
            rows={3}
            style={{ width: '100%', padding: '14px 16px', backgroundColor: '#F8F9FA', border: '1.5px solid #E5E7EB', borderRadius: 14, fontSize: 14, color: '#111827', lineHeight: 1.6, resize: 'none', outline: 'none', fontFamily: 'Inter, sans-serif', boxSizing: 'border-box' }}
          />
        </div>
      </div>

      <div style={{ padding: '0 24px 32px' }}>
        <PrimaryButton onClick={() => navigate('/map')} disabled={rating === 0}>Submit Feedback</PrimaryButton>
      </div>
    </div>
  );
}

// ─── Duplicate / Invalid Report Screen ─────────────────────────────
export function DuplicateReportScreen() {
  const navigate = useNavigate();
  const existingId = 'CV-2024-0042';

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <BackHeader title="Report Status" />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px 24px', textAlign: 'center', gap: 20 }}>
        <div style={{ width: 90, height: 90, borderRadius: 45, backgroundColor: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Flag size={40} color="#64748B" />
        </div>

        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#111827', margin: '0 0 10px' }}>Duplicate Issue Found</h2>
          <p style={{ fontSize: 14, color: '#6B7280', margin: 0, lineHeight: 1.6 }}>A similar issue has already been reported in this area. Your concern has been noted and merged with the existing report.</p>
        </div>

        <div style={{ width: '100%', backgroundColor: '#F8F9FA', borderRadius: 16, padding: '16px 18px', textAlign: 'left' }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: '#9CA3AF', margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Existing Report</p>
          <p style={{ fontSize: 15, fontWeight: 700, color: '#111827', margin: '0 0 4px' }}>Large pothole blocking half the road</p>
          <p style={{ fontSize: 12, color: '#9CA3AF', margin: '0 0 10px' }}>{existingId} · 47 supporters · In Progress</p>
          <button onClick={() => navigate(`/issue/${existingId}`)} style={{ display: 'flex', alignItems: 'center', gap: 6, backgroundColor: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}>
            <ExternalLink size={14} color={BRAND} />
            <span style={{ fontSize: 13, color: BRAND, fontWeight: 600 }}>View existing report</span>
          </button>
        </div>

        <div style={{ width: '100%', backgroundColor: BRAND_LIGHT, borderRadius: 14, padding: '14px 16px', textAlign: 'left' }}>
          <p style={{ fontSize: 13, color: '#374151', margin: 0, lineHeight: 1.5 }}>💡 Tip: You can upvote the existing report to show your support and help get it resolved faster.</p>
        </div>
      </div>

      <div style={{ padding: '0 24px 32px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <PrimaryButton onClick={() => navigate(`/issue/${existingId}/upvote`)}>Support Existing Report</PrimaryButton>
        <SecondaryButton onClick={() => navigate('/map')}>Go to Map</SecondaryButton>
      </div>
    </div>
  );
}

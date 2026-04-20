import { useNavigate, useParams } from 'react-router';
import { ThumbsUp, MessageCircle, MapPin, TrendingUp, Users, ChevronRight, Share2, Filter } from 'lucide-react';
import { COMMUNITY_FEED, MOCK_ISSUES } from '../data/mockData';
import { BRAND, BRAND_LIGHT, StatusBadge, CategoryChip, SeverityBadge, BackHeader, CATEGORY_CONFIG } from '../components/shared';

// ─── Community Screen ──────────────────────────────────────────────
export function CommunityScreen() {
  const navigate = useNavigate();

  const trending = COMMUNITY_FEED.filter(i => i.trending);
  const recent = COMMUNITY_FEED;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#fff', padding: '20px 20px 0', borderBottom: '1px solid #F1F5F9' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: '#111827', margin: '0 0 2px' }}>Community</h1>
            <p style={{ fontSize: 13, color: '#9CA3AF', margin: 0 }}>Ward 68 · Koramangala</p>
          </div>
          <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 20, backgroundColor: '#F1F5F9', border: 'none', cursor: 'pointer' }}>
            <Filter size={14} color="#374151" />
            <span style={{ fontSize: 13, fontWeight: 600, color: '#374151' }}>Filter</span>
          </button>
        </div>

        {/* Stats chips */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, overflowX: 'auto', paddingBottom: 2 }}>
          {[
            { label: '342 Issues Reported', color: BRAND },
            { label: '287 Resolved', color: '#16A34A' },
            { label: '1.2k Supporters', color: '#7C3AED' },
          ].map((stat, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, backgroundColor: '#F8F9FA', borderRadius: 20, padding: '6px 12px', flexShrink: 0 }}>
              <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: stat.color }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: '#374151', whiteSpace: 'nowrap' }}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Trending section */}
        <div style={{ padding: '16px 16px 8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <TrendingUp size={16} color="#E85D04" />
            <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: 0 }}>Trending in Your Area</p>
          </div>
          <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8 }}>
            {trending.map(item => {
              const catCfg = CATEGORY_CONFIG[item.category as any];
              const Icon = catCfg.Icon;
              return (
                <div
                  key={item.id}
                  onClick={() => navigate(`/community/${item.id}`)}
                  style={{ minWidth: 200, backgroundColor: '#fff', borderRadius: 16, padding: '14px 14px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', cursor: 'pointer', flexShrink: 0, border: '1px solid #F1F5F9' }}
                >
                  <div style={{ display: 'flex', gap: 6, marginBottom: 8, flexWrap: 'wrap' }}>
                    <StatusBadge status={item.status as any} />
                    <SeverityBadge severity={item.severity as any} />
                  </div>
                  <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: '0 0 6px', lineHeight: 1.3 }}>{item.title}</p>
                  <p style={{ fontSize: 12, color: '#9CA3AF', margin: '0 0 10px' }}>📍 {item.ward}</p>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <ThumbsUp size={12} color="#9CA3AF" />
                      <span style={{ fontSize: 12, color: '#9CA3AF' }}>{item.upvotes}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <MessageCircle size={12} color="#9CA3AF" />
                      <span style={{ fontSize: 12, color: '#9CA3AF' }}>{item.comments}</span>
                    </div>
                    <span style={{ fontSize: 12, color: '#9CA3AF' }}>{item.time}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Nearby issues feed */}
        <div style={{ padding: '0 16px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <MapPin size={16} color={BRAND} />
            <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: 0 }}>Nearby Issues</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {recent.map(item => {
              const catCfg = CATEGORY_CONFIG[item.category as any];
              const Icon = catCfg.Icon;
              return (
                <div
                  key={item.id}
                  onClick={() => navigate(`/community/${item.id}`)}
                  style={{ backgroundColor: '#fff', borderRadius: 16, padding: '14px 16px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', cursor: 'pointer', border: '1px solid #F1F5F9' }}
                >
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: catCfg.color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={20} color={catCfg.color} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                        <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: 0, flex: 1, paddingRight: 8, lineHeight: 1.3 }}>{item.title}</p>
                        <StatusBadge status={item.status as any} />
                      </div>
                      <p style={{ fontSize: 12, color: '#9CA3AF', margin: '0 0 8px' }}>📍 {item.ward} · {item.time}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <button style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                          <ThumbsUp size={14} color="#9CA3AF" />
                          <span style={{ fontSize: 13, color: '#6B7280' }}>{item.upvotes}</span>
                        </button>
                        <button style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                          <MessageCircle size={14} color="#9CA3AF" />
                          <span style={{ fontSize: 13, color: '#6B7280' }}>{item.comments}</span>
                        </button>
                        <button style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginLeft: 'auto' }}>
                          <Share2 size={14} color="#9CA3AF" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active citizens */}
        <div style={{ padding: '0 16px 24px' }}>
          <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: '16px 18px', border: '1px solid #F1F5F9' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <Users size={16} color={BRAND} />
              <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: 0 }}>Active Citizens This Week</p>
            </div>
            <div style={{ display: 'flex', gap: -8 }}>
              {['P', 'A', 'R', 'K', 'S', 'M', '+12'].map((initial, i) => (
                <div key={i} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: i < 6 ? [BRAND, '#16A34A', '#7C3AED', '#E85D04', '#F59E0B', '#6366F1'][i] : '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff', marginLeft: i > 0 ? -8 : 0 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: i < 6 ? '#fff' : '#6B7280' }}>{initial}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 13, color: '#6B7280', margin: '10px 0 0' }}>19 citizens reported issues in Ward 68 this week</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Community Issue Detail Screen ─────────────────────────────────
export function CommunityIssueDetailScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const feedItem = COMMUNITY_FEED.find(f => f.id === id) || COMMUNITY_FEED[0];
  const issue = MOCK_ISSUES.find(i => i.id === feedItem.issueId) || MOCK_ISSUES[0];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      <BackHeader title="Community Issue" />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Issue card */}
        <div style={{ backgroundColor: '#fff', padding: '20px 20px', borderBottom: '1px solid #F1F5F9', marginBottom: 8 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
            <StatusBadge status={issue.status} size="md" />
            <CategoryChip category={issue.category} />
            {feedItem.trending && (
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, backgroundColor: '#FFF4E6', color: '#E85D04', padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
                <TrendingUp size={11} /> Trending
              </span>
            )}
          </div>
          <h1 style={{ fontSize: 20, fontWeight: 800, color: '#111827', margin: '0 0 8px', lineHeight: 1.3 }}>{issue.title}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
            <MapPin size={14} color="#9CA3AF" />
            <p style={{ fontSize: 13, color: '#6B7280', margin: 0 }}>{issue.address}</p>
          </div>
          <p style={{ fontSize: 14, color: '#374151', margin: '12px 0', lineHeight: 1.6 }}>{issue.description}</p>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 16, padding: '12px 0', borderTop: '1px solid #F1F5F9' }}>
            {[
              { icon: <ThumbsUp size={14} color={BRAND} />, label: `${issue.upvotes} Supporters` },
              { icon: <MessageCircle size={14} color="#7C3AED" />, label: `${issue.comments.length} Comments` },
              { icon: <MapPin size={14} color="#16A34A" />, label: issue.ward },
            ].map((stat, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {stat.icon}
                <span style={{ fontSize: 12, fontWeight: 600, color: '#374151' }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div style={{ backgroundColor: '#fff', padding: '16px 20px', marginBottom: 8, display: 'flex', gap: 10 }}>
          <button
            onClick={() => navigate(`/issue/${issue.id}/upvote`)}
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '13px', borderRadius: 14, backgroundColor: BRAND_LIGHT, border: `1.5px solid ${BRAND}`, cursor: 'pointer' }}
          >
            <ThumbsUp size={16} color={BRAND} />
            <span style={{ fontSize: 14, fontWeight: 600, color: BRAND }}>Support</span>
          </button>
          <button
            onClick={() => navigate(`/issue/${issue.id}/comments`)}
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '13px', borderRadius: 14, backgroundColor: '#F8F9FA', border: '1.5px solid #E5E7EB', cursor: 'pointer' }}
          >
            <MessageCircle size={16} color="#374151" />
            <span style={{ fontSize: 14, fontWeight: 600, color: '#374151' }}>Comment</span>
          </button>
          <button
            onClick={() => navigate(`/issue/${issue.id}/share`)}
            style={{ width: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '13px', borderRadius: 14, backgroundColor: '#F8F9FA', border: '1.5px solid #E5E7EB', cursor: 'pointer' }}
          >
            <Share2 size={16} color="#374151" />
          </button>
        </div>

        {/* View full issue */}
        <div style={{ padding: '0 16px 24px' }}>
          <div
            onClick={() => navigate(`/issue/${issue.id}`)}
            style={{ backgroundColor: '#fff', borderRadius: 16, padding: '16px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', border: '1px solid #F1F5F9' }}
          >
            <div>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#374151', margin: '0 0 2px' }}>View Full Issue Details</p>
              <p style={{ fontSize: 12, color: '#9CA3AF', margin: 0 }}>Timeline, authority assignment, and more</p>
            </div>
            <ChevronRight size={18} color={BRAND} />
          </div>
        </div>
      </div>
    </div>
  );
}

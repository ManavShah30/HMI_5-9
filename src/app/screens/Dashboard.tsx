import { useState } from 'react';
import { useNavigate } from 'react-router';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, ChevronRight, ArrowLeft } from 'lucide-react';
import { WARD_STATS, MY_REPORTS, MOCK_ISSUES } from '../data/mockData';
import { BRAND, BRAND_LIGHT, ALERT, SUCCESS, BackHeader, StatusBadge, IssueCard } from '../components/shared';

const TABS = ['Ward Stats', 'My Reports'];

// ─── Ward Performance Dashboard Screen ────────────────────────────
export function WardDashboardScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      {/* Header */}
      <div style={{ backgroundColor: BRAND, padding: '20px 20px 0' }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: '#fff', margin: '0 0 4px' }}>Dashboard</h1>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', margin: '0 0 16px' }}>Ward {WARD_STATS.wardNumber} · {WARD_STATS.wardName}</p>
        <div style={{ display: 'flex', gap: 0 }}>
          {TABS.map((tab, i) => (
            <button
              key={i}
              onClick={() => i === 1 ? navigate('/dashboard/my-reports') : setActiveTab(i)}
              style={{ flex: 1, padding: '12px 4px', background: 'none', border: 'none', cursor: 'pointer', borderBottom: `3px solid ${activeTab === i && i === 0 ? '#fff' : 'transparent'}`, transition: 'border-color 0.2s' }}
            >
              <span style={{ fontSize: 13, fontWeight: 700, color: activeTab === i && i === 0 ? '#fff' : 'rgba(255,255,255,0.55)' }}>{tab}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Summary cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, padding: '16px 16px 0' }}>
          {[
            { label: 'Total Reported', value: WARD_STATS.totalReported, color: '#374151', bg: '#fff', icon: '📊' },
            { label: 'Resolved', value: WARD_STATS.resolved, color: '#16A34A', bg: '#DCFCE7', icon: '✅' },
            { label: 'In Progress', value: WARD_STATS.inProgress, color: '#7C3AED', bg: '#F3EEFF', icon: '🔄' },
            { label: 'Pending', value: WARD_STATS.pending, color: '#E85D04', bg: '#FFF4E6', icon: '⏳' },
          ].map((stat, i) => (
            <div key={i} style={{ backgroundColor: stat.bg, borderRadius: 16, padding: '16px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: 22, marginBottom: 8 }}>{stat.icon}</div>
              <p style={{ fontSize: 26, fontWeight: 800, color: stat.color, margin: '0 0 4px' }}>{stat.value}</p>
              <p style={{ fontSize: 12, color: '#6B7280', margin: 0, fontWeight: 500 }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* KPI row */}
        <div style={{ display: 'flex', gap: 10, padding: '10px 16px 0' }}>
          <div style={{ flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: '14px', textAlign: 'center' }}>
            <p style={{ fontSize: 22, fontWeight: 800, color: BRAND, margin: '0 0 4px' }}>{WARD_STATS.avgResolutionDays}<span style={{ fontSize: 12, fontWeight: 500 }}> days</span></p>
            <p style={{ fontSize: 11, color: '#9CA3AF', margin: 0 }}>Avg. Resolution Time</p>
          </div>
          <div style={{ flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: '14px', textAlign: 'center' }}>
            <p style={{ fontSize: 22, fontWeight: 800, color: '#16A34A', margin: '0 0 4px' }}>{WARD_STATS.slaCompliance}<span style={{ fontSize: 12, fontWeight: 500 }}>%</span></p>
            <p style={{ fontSize: 11, color: '#9CA3AF', margin: 0 }}>SLA Compliance</p>
          </div>
        </div>

        {/* Resolution donut */}
        <div style={{ backgroundColor: '#fff', margin: '10px 16px 0', borderRadius: 16, padding: '16px 18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: 0 }}>Resolution Rate</p>
            <button onClick={() => navigate('/dashboard/insights')} style={{ fontSize: 12, color: BRAND, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>Details →</button>
          </div>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <div style={{ position: 'relative', width: 100, height: 100, flexShrink: 0 }}>
              <ResponsiveContainer width={100} height={100}>
                <PieChart>
                  <Pie data={[{ value: WARD_STATS.resolved }, { value: WARD_STATS.totalReported - WARD_STATS.resolved }]} cx={50} cy={50} innerRadius={32} outerRadius={48} startAngle={90} endAngle={-270} dataKey="value" strokeWidth={0}>
                    <Cell fill="#16A34A" />
                    <Cell fill="#E5E7EB" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <p style={{ fontSize: 16, fontWeight: 800, color: '#16A34A', margin: 0 }}>84%</p>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              {[{ label: 'Resolved', value: WARD_STATS.resolved, color: '#16A34A' }, { label: 'In Progress', value: WARD_STATS.inProgress, color: '#7C3AED' }, { label: 'Pending', value: WARD_STATS.pending, color: ALERT }].map((row, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: i < 2 ? 8 : 0 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: row.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: '#6B7280', flex: 1 }}>{row.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly trend */}
        <div style={{ backgroundColor: '#fff', margin: '10px 16px 0', borderRadius: 16, padding: '16px 18px' }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: '0 0 16px' }}>Weekly Trend</p>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={WARD_STATS.weeklyTrend} barSize={16} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ borderRadius: 10, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: 12 }} />
              <Bar dataKey="reported" fill="#E5E7EB" radius={[6, 6, 0, 0]} name="Reported" />
              <Bar dataKey="resolved" fill={BRAND} radius={[6, 6, 0, 0]} name="Resolved" />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: '#E5E7EB' }} />
              <span style={{ fontSize: 11, color: '#9CA3AF' }}>Reported</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: BRAND }} />
              <span style={{ fontSize: 11, color: '#9CA3AF' }}>Resolved</span>
            </div>
          </div>
        </div>

        {/* Category breakdown */}
        <div style={{ backgroundColor: '#fff', margin: '10px 16px 16px', borderRadius: 16, padding: '16px 18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: 0 }}>By Category</p>
            <button onClick={() => navigate('/dashboard/insights')} style={{ fontSize: 12, color: BRAND, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>View All</button>
          </div>
          {WARD_STATS.categories.map((cat, i) => {
            const pct = Math.round((cat.resolved / cat.count) * 100);
            return (
              <div key={i} style={{ marginBottom: i < WARD_STATS.categories.length - 1 ? 12 : 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#374151' }}>{cat.name}</span>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span style={{ fontSize: 12, color: '#9CA3AF' }}>{cat.resolved}/{cat.count}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: pct >= 80 ? '#16A34A' : pct >= 60 ? BRAND : ALERT }}>{pct}%</span>
                  </div>
                </div>
                <div style={{ height: 6, borderRadius: 3, backgroundColor: '#F1F5F9', overflow: 'hidden' }}>
                  <div style={{ width: `${pct}%`, height: '100%', borderRadius: 3, backgroundColor: pct >= 80 ? '#16A34A' : pct >= 60 ? BRAND : ALERT, transition: 'width 0.5s ease' }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── My Reports Dashboard Screen ──────────────────────────────────
export function MyReportsDashboardScreen() {
  const navigate = useNavigate();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      <div style={{ backgroundColor: BRAND, padding: '20px 20px 16px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'rgba(255,255,255,0.15)', border: 'none', width: 40, height: 40, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', marginBottom: 16 }}>
          <ArrowLeft size={18} color="#fff" />
        </button>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: '#fff', margin: '0 0 4px' }}>My Reports</h1>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', margin: 0 }}>Personal activity dashboard</p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, padding: '16px 16px 0' }}>
          {[
            { label: 'Submitted', value: '6', icon: '📋', color: '#374151' },
            { label: 'Resolved', value: '4', icon: '✅', color: '#16A34A' },
            { label: 'Upvotes', value: '65', icon: '👍', color: BRAND },
          ].map((stat, i) => (
            <div key={i} style={{ backgroundColor: '#fff', borderRadius: 14, padding: '14px 10px', textAlign: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{stat.icon}</div>
              <p style={{ fontSize: 22, fontWeight: 800, color: stat.color, margin: '0 0 2px' }}>{stat.value}</p>
              <p style={{ fontSize: 11, color: '#9CA3AF', margin: 0 }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Activity insight */}
        <div style={{ backgroundColor: '#fff', margin: '10px 16px 0', borderRadius: 16, padding: '16px 18px' }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: BRAND_LIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <TrendingUp size={16} color={BRAND} />
            </div>
            <div>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: 0 }}>Great Contribution!</p>
              <p style={{ fontSize: 12, color: '#9CA3AF', margin: 0 }}>You're in the top 15% of reporters in Ward 12</p>
            </div>
          </div>
          <div style={{ backgroundColor: '#F8F9FA', borderRadius: 12, padding: '10px 14px' }}>
            <p style={{ fontSize: 13, color: '#6B7280', margin: 0 }}>67% of your reports have been resolved — above ward average of 54%</p>
          </div>
        </div>

        {/* Recent reports */}
        <div style={{ padding: '10px 16px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: 0 }}>Recent Reports</p>
            <button onClick={() => navigate('/my-reports')} style={{ fontSize: 12, color: BRAND, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>View All</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {MOCK_ISSUES.slice(0, 3).map(issue => (
              <IssueCard key={issue.id} issue={issue} onClick={() => navigate(`/issue/${issue.id}`)} />
            ))}
          </div>
        </div>

        {/* Badge */}
        <div style={{ margin: '10px 16px 24px', backgroundColor: '#FFF4E6', borderRadius: 16, padding: '16px 18px', display: 'flex', gap: 14, alignItems: 'center' }}>
          <span style={{ fontSize: 36 }}>🏅</span>
          <div>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#92400E', margin: '0 0 4px' }}>Active Citizen Badge</p>
            <p style={{ fontSize: 13, color: '#B45309', margin: 0 }}>Submit 2 more reports to earn the "Community Champion" badge</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Insights Detail Screen ────────────────────────────────────────
export function InsightsDetailScreen() {
  const navigate = useNavigate();

  const catData = WARD_STATS.categories.map(c => ({ name: c.name, value: c.count, resolved: c.resolved }));

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8F9FA' }}>
      <BackHeader title="Ward Insights" />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Category distribution */}
        <div style={{ backgroundColor: '#fff', margin: '16px 16px 0', borderRadius: 16, padding: '16px 18px' }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: '0 0 16px' }}>Issue Category Distribution</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={catData} layout="vertical" barSize={14}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#6B7280' }} width={80} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: 12 }} />
              <Bar dataKey="resolved" fill="#16A34A" radius={[0, 6, 6, 0]} name="Resolved" />
              <Bar dataKey="value" fill="#E5E7EB" radius={[0, 6, 6, 0]} name="Total" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* SLA insight */}
        <div style={{ backgroundColor: '#fff', margin: '10px 16px 0', borderRadius: 16, padding: '16px 18px' }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: '0 0 14px' }}>SLA Compliance Breakdown</p>
          {[
            { label: 'Roads', sla: 78, color: BRAND },
            { label: 'Garbage', sla: 92, color: '#16A34A' },
            { label: 'Water', sla: 95, color: '#0369A1' },
            { label: 'Drainage', sla: 68, color: ALERT },
            { label: 'Streetlights', sla: 71, color: '#D97706' },
          ].map((row, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: i < 4 ? 12 : 0 }}>
              <span style={{ fontSize: 12, color: '#6B7280', width: 80, flexShrink: 0 }}>{row.label}</span>
              <div style={{ flex: 1, height: 8, borderRadius: 4, backgroundColor: '#F1F5F9', overflow: 'hidden' }}>
                <div style={{ width: `${row.sla}%`, height: '100%', borderRadius: 4, backgroundColor: row.color }} />
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: row.color, width: 36, textAlign: 'right', flexShrink: 0 }}>{row.sla}%</span>
            </div>
          ))}
        </div>

        {/* Resolution time */}
        <div style={{ backgroundColor: '#fff', margin: '10px 16px 16px', borderRadius: 16, padding: '16px 18px' }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: '0 0 14px' }}>Average Resolution Time (Days)</p>
          {[
            { label: 'Critical Issues', value: 1.2, color: '#DC2626' },
            { label: 'High Severity', value: 3.4, color: ALERT },
            { label: 'Medium Severity', value: 5.8, color: '#D97706' },
            { label: 'Low Severity', value: 8.2, color: '#16A34A' },
          ].map((row, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: i < 3 ? '1px solid #F8F9FA' : 'none', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: row.color }} />
                <span style={{ fontSize: 13, color: '#374151' }}>{row.label}</span>
              </div>
              <span style={{ fontSize: 14, fontWeight: 700, color: row.color }}>{row.value} days</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

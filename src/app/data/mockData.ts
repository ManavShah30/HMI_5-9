export type IssueStatus = 'reported' | 'assigned' | 'in_progress' | 'resolved' | 'rejected' | 'duplicate';
export type Severity = 'low' | 'medium' | 'high' | 'critical';
export type Category = 'roads' | 'garbage' | 'water' | 'drainage' | 'streetlights' | 'sewage' | 'safety' | 'other';

export interface TimelineStep {
  status: IssueStatus;
  label: string;
  timestamp: string;
  note: string;
  by: string;
  department: string;
  completed: boolean;
}

export interface Comment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  timestamp: string;
  isAuthority: boolean;
}

export interface Issue {
  id: string;
  title: string;
  category: Category;
  description: string;
  status: IssueStatus;
  severity: Severity;
  ward: string;
  wardNumber: number;
  address: string;
  landmark: string;
  mapX: number;
  mapY: number;
  reportedBy: string;
  reportedAt: string;
  upvotes: number;
  hasUpvoted: boolean;
  images: string[];
  assignedTo: string;
  department: string;
  estimatedResolution: string;
  resolvedAt?: string;
  timeline: TimelineStep[];
  comments: Comment[];
  isMyReport?: boolean;
}

export const MOCK_ISSUES: Issue[] = [
  {
    id: 'CV-2024-0042',
    title: 'Large pothole blocking half the road',
    category: 'roads',
    description: 'A massive pothole has appeared near the main junction. It is causing traffic jams and two-wheelers have fallen. Needs urgent repair.',
    status: 'in_progress',
    severity: 'high',
    ward: 'Koramangala',
    wardNumber: 68,
    address: '80 Feet Road, Koramangala 4th Block',
    landmark: 'Near Jyothi Nivas College',
    mapX: 22,
    mapY: 28,
    reportedBy: 'Priya Sharma',
    reportedAt: '2024-01-15T09:30:00Z',
    upvotes: 47,
    hasUpvoted: false,
    images: [],
    assignedTo: 'Ramesh Kumar',
    department: 'BBMP Roads Division',
    estimatedResolution: '2024-01-20T18:00:00Z',
    timeline: [
      { status: 'reported', label: 'Reported', timestamp: '15 Jan, 9:30 AM', note: 'Issue reported by citizen', by: 'Priya Sharma', department: 'Citizen', completed: true },
      { status: 'assigned', label: 'Assigned', timestamp: '15 Jan, 11:45 AM', note: 'Assigned to Roads Division', by: 'System', department: 'BBMP Control Room', completed: true },
      { status: 'in_progress', label: 'In Progress', timestamp: '16 Jan, 8:00 AM', note: 'Road repair team dispatched. Materials being arranged.', by: 'Ramesh Kumar', department: 'BBMP Roads Division', completed: true },
      { status: 'resolved', label: 'Resolved', timestamp: 'Expected 20 Jan', note: 'Pending', by: '-', department: '-', completed: false },
    ],
    comments: [
      { id: 'c1', author: 'Rajesh M', avatar: 'R', text: 'This pothole is very dangerous! My scooter got damaged last week.', timestamp: '15 Jan, 2:00 PM', isAuthority: false },
      { id: 'c2', author: 'BBMP Roads Division', avatar: 'B', text: 'We have received your complaint and a repair team has been dispatched. Work will begin tomorrow morning.', timestamp: '16 Jan, 9:00 AM', isAuthority: true },
      { id: 'c3', author: 'Sunita K', avatar: 'S', text: 'Please fix this soon. It is very difficult to drive here.', timestamp: '16 Jan, 11:30 AM', isAuthority: false },
    ],
    isMyReport: false,
  },
  {
    id: 'CV-2024-0041',
    title: 'Garbage overflowing near park entrance',
    category: 'garbage',
    description: 'The garbage bin near the park entrance has not been collected for 5 days. Garbage is overflowing onto the footpath.',
    status: 'reported',
    severity: 'medium',
    ward: 'Indiranagar',
    wardNumber: 45,
    address: '100 Feet Road, Indiranagar',
    landmark: 'Near CMH Road Park',
    mapX: 58,
    mapY: 18,
    reportedBy: 'Amit Verma',
    reportedAt: '2024-01-16T07:15:00Z',
    upvotes: 23,
    hasUpvoted: true,
    images: [],
    assignedTo: '-',
    department: 'BBMP Waste Management',
    estimatedResolution: '2024-01-18T18:00:00Z',
    timeline: [
      { status: 'reported', label: 'Reported', timestamp: '16 Jan, 7:15 AM', note: 'Issue reported by citizen', by: 'Amit Verma', department: 'Citizen', completed: true },
      { status: 'assigned', label: 'Assigned', timestamp: 'Pending', note: 'Awaiting assignment', by: '-', department: '-', completed: false },
      { status: 'in_progress', label: 'In Progress', timestamp: '-', note: '-', by: '-', department: '-', completed: false },
      { status: 'resolved', label: 'Resolved', timestamp: '-', note: '-', by: '-', department: '-', completed: false },
    ],
    comments: [
      { id: 'c4', author: 'Deepa N', avatar: 'D', text: 'This is unbearable. The smell is terrible.', timestamp: '16 Jan, 10:00 AM', isAuthority: false },
    ],
    isMyReport: false,
  },
  {
    id: 'CV-2024-0038',
    title: 'Streetlight not working for 2 weeks',
    category: 'streetlights',
    description: 'The streetlight at the corner of 5th Main has been dark for over 2 weeks. This stretch is very unsafe at night.',
    status: 'assigned',
    severity: 'high',
    ward: 'HSR Layout',
    wardNumber: 12,
    address: '5th Main Road, HSR Layout Sector 2',
    landmark: 'Near BDA Complex',
    mapX: 75,
    mapY: 42,
    reportedBy: 'You',
    reportedAt: '2024-01-10T20:00:00Z',
    upvotes: 31,
    hasUpvoted: false,
    images: [],
    assignedTo: 'BESCOM Division 3',
    department: 'BESCOM',
    estimatedResolution: '2024-01-19T18:00:00Z',
    timeline: [
      { status: 'reported', label: 'Reported', timestamp: '10 Jan, 8:00 PM', note: 'Issue reported by citizen', by: 'You', department: 'Citizen', completed: true },
      { status: 'assigned', label: 'Assigned', timestamp: '11 Jan, 10:30 AM', note: 'Assigned to BESCOM Division 3 for repair', by: 'System', department: 'BESCOM Control', completed: true },
      { status: 'in_progress', label: 'In Progress', timestamp: 'Pending', note: 'Awaiting technician visit', by: '-', department: '-', completed: false },
      { status: 'resolved', label: 'Resolved', timestamp: '-', note: '-', by: '-', department: '-', completed: false },
    ],
    comments: [],
    isMyReport: true,
  },
  {
    id: 'CV-2024-0029',
    title: 'Water pipeline leaking onto road',
    category: 'water',
    description: 'A major water pipeline has burst under the road. Water is continuously flowing and causing road damage.',
    status: 'resolved',
    severity: 'critical',
    ward: 'Whitefield',
    wardNumber: 23,
    address: 'Marathahalli Bridge Road, Whitefield',
    landmark: 'Near Phoenix Marketcity',
    mapX: 40,
    mapY: 65,
    reportedBy: 'Kiran Rao',
    reportedAt: '2024-01-05T14:00:00Z',
    upvotes: 89,
    hasUpvoted: false,
    images: [],
    assignedTo: 'BWSSB Zone 4',
    department: 'BWSSB',
    estimatedResolution: '2024-01-08T18:00:00Z',
    resolvedAt: '2024-01-07T16:30:00Z',
    timeline: [
      { status: 'reported', label: 'Reported', timestamp: '5 Jan, 2:00 PM', note: 'Issue reported by citizen', by: 'Kiran Rao', department: 'Citizen', completed: true },
      { status: 'assigned', label: 'Assigned', timestamp: '5 Jan, 3:15 PM', note: 'Assigned to BWSSB Zone 4 as critical issue', by: 'System', department: 'BBMP Control Room', completed: true },
      { status: 'in_progress', label: 'In Progress', timestamp: '5 Jan, 5:00 PM', note: 'Emergency repair team dispatched', by: 'BWSSB Engineer', department: 'BWSSB Zone 4', completed: true },
      { status: 'resolved', label: 'Resolved', timestamp: '7 Jan, 4:30 PM', note: 'Pipeline repaired and road patch work completed. Issue resolved.', by: 'Suresh Naik', department: 'BWSSB Zone 4', completed: true },
    ],
    comments: [
      { id: 'c5', author: 'BWSSB Zone 4', avatar: 'B', text: 'Pipeline has been repaired successfully. Road restoration work completed. Thank you for reporting.', timestamp: '7 Jan, 4:45 PM', isAuthority: true },
    ],
    isMyReport: false,
  },
  {
    id: 'CV-2024-0035',
    title: 'Drain overflow causing waterlogging',
    category: 'drainage',
    description: 'Storm drain is clogged and overflowing onto the road. The entire street is waterlogged even when it rains lightly.',
    status: 'in_progress',
    severity: 'high',
    ward: 'Koramangala',
    wardNumber: 68,
    address: '12th Main, Koramangala 6th Block',
    landmark: 'Near Forum Mall',
    mapX: 28,
    mapY: 55,
    reportedBy: 'Meena Krishnan',
    reportedAt: '2024-01-12T11:00:00Z',
    upvotes: 56,
    hasUpvoted: false,
    images: [],
    assignedTo: 'BBMP Drainage Cell',
    department: 'BBMP Drainage Division',
    estimatedResolution: '2024-01-22T18:00:00Z',
    timeline: [
      { status: 'reported', label: 'Reported', timestamp: '12 Jan, 11:00 AM', note: 'Issue reported', by: 'Meena Krishnan', department: 'Citizen', completed: true },
      { status: 'assigned', label: 'Assigned', timestamp: '12 Jan, 2:00 PM', note: 'Assigned to drainage cell', by: 'System', department: 'BBMP Control Room', completed: true },
      { status: 'in_progress', label: 'In Progress', timestamp: '14 Jan, 9:00 AM', note: 'Desilting work in progress', by: 'BBMP Crew', department: 'BBMP Drainage Division', completed: true },
      { status: 'resolved', label: 'Resolved', timestamp: 'Expected 22 Jan', note: 'Pending', by: '-', department: '-', completed: false },
    ],
    comments: [],
    isMyReport: false,
  },
  {
    id: 'CV-2024-0033',
    title: 'Broken footpath tiles - safety hazard',
    category: 'roads',
    description: 'Multiple footpath tiles are broken and uplifted. Elderly people and children are falling.',
    status: 'resolved',
    severity: 'medium',
    ward: 'Indiranagar',
    wardNumber: 45,
    address: 'CMH Road, Indiranagar',
    landmark: 'Near Indiranagar Metro Station',
    mapX: 62,
    mapY: 72,
    reportedBy: 'You',
    reportedAt: '2023-12-28T10:00:00Z',
    upvotes: 34,
    hasUpvoted: true,
    images: [],
    assignedTo: 'BBMP Roads Division',
    department: 'BBMP',
    estimatedResolution: '2024-01-05T18:00:00Z',
    resolvedAt: '2024-01-04T15:00:00Z',
    timeline: [
      { status: 'reported', label: 'Reported', timestamp: '28 Dec, 10:00 AM', note: 'Issue reported', by: 'You', department: 'Citizen', completed: true },
      { status: 'assigned', label: 'Assigned', timestamp: '28 Dec, 2:00 PM', note: 'Assigned', by: 'System', department: 'BBMP', completed: true },
      { status: 'in_progress', label: 'In Progress', timestamp: '2 Jan, 9:00 AM', note: 'Repair work started', by: 'BBMP Team', department: 'BBMP Roads', completed: true },
      { status: 'resolved', label: 'Resolved', timestamp: '4 Jan, 3:00 PM', note: 'All broken tiles replaced. Area is safe now.', by: 'Inspector Mohan', department: 'BBMP Roads Division', completed: true },
    ],
    comments: [],
    isMyReport: true,
  },
];

export const MY_REPORTS = MOCK_ISSUES.filter(i => i.isMyReport || i.reportedBy === 'You');

export const WARD_STATS = {
  wardName: 'Koramangala',
  wardNumber: 68,
  totalReported: 342,
  resolved: 287,
  inProgress: 38,
  pending: 17,
  avgResolutionDays: 4.2,
  slaCompliance: 84,
  categories: [
    { name: 'Roads', count: 98, resolved: 80 },
    { name: 'Garbage', count: 87, resolved: 76 },
    { name: 'Drainage', count: 62, resolved: 50 },
    { name: 'Water', count: 45, resolved: 41 },
    { name: 'Streetlights', count: 34, resolved: 28 },
    { name: 'Sewage', count: 16, resolved: 12 },
  ],
  weeklyTrend: [
    { week: 'W1', reported: 42, resolved: 38 },
    { week: 'W2', reported: 55, resolved: 48 },
    { week: 'W3', reported: 38, resolved: 42 },
    { week: 'W4', reported: 61, resolved: 52 },
  ],
};

export const NOTIFICATIONS = [
  { id: 'n1', type: 'update', title: 'Your report is In Progress', body: 'The streetlight repair on 5th Main has been assigned to BESCOM. Work expected by 19 Jan.', issueId: 'CV-2024-0038', timestamp: '2 hours ago', read: false, icon: 'info' },
  { id: 'n2', type: 'resolved', title: 'Issue Resolved! 🎉', body: 'Your report "Broken footpath tiles" has been resolved. Rate the resolution quality.', issueId: 'CV-2024-0033', timestamp: '2 days ago', read: false, icon: 'success' },
  { id: 'n3', type: 'sla', title: 'SLA Risk: Pothole on 80 Feet Rd', body: 'This issue has been open for 4 days. Expected resolution by 20 Jan.', issueId: 'CV-2024-0042', timestamp: '5 hours ago', read: true, icon: 'warning' },
  { id: 'n4', type: 'upvote', title: '12 people upvoted your report', body: 'Your streetlight report is gaining community support in Ward 12.', issueId: 'CV-2024-0038', timestamp: '1 day ago', read: true, icon: 'heart' },
  { id: 'n5', type: 'comment', title: 'New official reply', body: 'BBMP Roads Division has commented on the pothole issue near Jyothi Nivas College.', issueId: 'CV-2024-0042', timestamp: '3 days ago', read: true, icon: 'comment' },
];

export const COMMUNITY_FEED = [
  { id: 'cf1', issueId: 'CV-2024-0042', title: 'Large pothole blocking half the road', category: 'roads', status: 'in_progress', severity: 'high', ward: 'Koramangala', upvotes: 47, comments: 3, time: '2 hours ago', trending: true },
  { id: 'cf2', issueId: 'CV-2024-0041', title: 'Garbage overflowing near park entrance', category: 'garbage', status: 'reported', severity: 'medium', ward: 'Indiranagar', upvotes: 23, comments: 1, time: '6 hours ago', trending: false },
  { id: 'cf3', issueId: 'CV-2024-0035', title: 'Drain overflow causing waterlogging', category: 'drainage', status: 'in_progress', severity: 'high', ward: 'Koramangala', upvotes: 56, comments: 0, time: '3 days ago', trending: true },
  { id: 'cf4', issueId: 'CV-2024-0038', title: 'Streetlight not working for 2 weeks', category: 'streetlights', status: 'assigned', severity: 'high', ward: 'HSR Layout', upvotes: 31, comments: 0, time: '6 days ago', trending: false },
  { id: 'cf5', issueId: 'CV-2024-0029', title: 'Water pipeline leaking onto road', category: 'water', status: 'resolved', severity: 'critical', ward: 'Whitefield', upvotes: 89, comments: 1, time: '11 days ago', trending: false },
];

export const DRAFT_ISSUE = {
  step: 4,
  category: 'garbage',
  location: 'BTM Layout 2nd Stage, 15th Cross',
  ward: 'BTM Layout',
  description: 'Garbage pile near the residential area entrance...',
  severity: 'medium',
};

export const USER_PROFILE = {
  name: 'Arjun Mehta',
  phone: '+91 98765 43210',
  ward: 'HSR Layout',
  wardNumber: 12,
  language: 'English',
  avatar: 'A',
  totalReports: 6,
  resolvedReports: 4,
  upvotesReceived: 65,
  memberSince: 'October 2023',
};

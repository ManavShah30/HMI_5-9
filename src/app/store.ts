import { Category, Severity } from './data/mockData';

export interface ReportDraft {
  step: number;
  category: Category | '';
  mapX: number;
  mapY: number;
  address: string;
  ward: string;
  landmark: string;
  description: string;
  severity: Severity | '';
  photos: string[];
  contactPreference: 'anonymous' | 'notification' | 'follow_up';
  isAnonymous: boolean;
}

export const reportDraft: ReportDraft = {
  step: 1,
  category: '',
  mapX: 35,
  mapY: 45,
  address: 'MG Road, Bengaluru',
  ward: 'Shivajinagar',
  landmark: 'Near MG Road Metro Station',
  description: '',
  severity: '',
  photos: [],
  contactPreference: 'notification',
  isAnonymous: false,
};

export function resetDraft() {
  reportDraft.step = 1;
  reportDraft.category = '';
  reportDraft.description = '';
  reportDraft.severity = '';
  reportDraft.photos = [];
  reportDraft.contactPreference = 'notification';
  reportDraft.isAnonymous = false;
}

import { StateData } from './types';

export const states: StateData[] = [
  { id: 'all-india', slug: 'all-india', name: 'All India (National)', incidentIds: ['inc-001', 'inc-003', 'inc-004', 'inc-007', 'inc-008', 'inc-021', 'inc-022', 'inc-023'] },
  { id: 'bihar', slug: 'bihar', name: 'Bihar', incidentIds: ['inc-006', 'inc-012', 'inc-019', 'inc-020'] },
  { id: 'delhi', slug: 'delhi', name: 'Delhi', incidentIds: ['inc-005'] },
  { id: 'gujarat', slug: 'gujarat', name: 'Gujarat', incidentIds: ['inc-020'] },
  { id: 'haryana', slug: 'haryana', name: 'Haryana', incidentIds: ['inc-001', 'inc-008', 'inc-010'] },
  { id: 'himachal-pradesh', slug: 'himachal-pradesh', name: 'Himachal Pradesh', incidentIds: ['inc-005', 'inc-013'] },
  { id: 'jharkhand', slug: 'jharkhand', name: 'Jharkhand', incidentIds: ['inc-017', 'inc-019', 'inc-020'] },
  { id: 'madhya-pradesh', slug: 'madhya-pradesh', name: 'Madhya Pradesh', incidentIds: ['inc-002'] },
  { id: 'maharashtra', slug: 'maharashtra', name: 'Maharashtra', incidentIds: ['inc-007', 'inc-024'] },
  { id: 'rajasthan', slug: 'rajasthan', name: 'Rajasthan', incidentIds: ['inc-009', 'inc-014', 'inc-024'] },
  { id: 'telangana', slug: 'telangana', name: 'Telangana', incidentIds: ['inc-015'] },
  { id: 'uttar-pradesh', slug: 'uttar-pradesh', name: 'Uttar Pradesh', incidentIds: ['inc-016', 'inc-018'] },
  { id: 'uttarakhand', slug: 'uttarakhand', name: 'Uttarakhand', incidentIds: ['inc-011'] },
];

export function getStateBySlug(slug: string): StateData | undefined {
  return states.find(s => s.slug === slug);
}

export function getStatesWithIncidents(): StateData[] {
  return states.filter(s => s.incidentIds.length > 0 && s.slug !== 'all-india');
}

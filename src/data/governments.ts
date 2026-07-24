import { GovernmentTenure } from './types';

export const governments: GovernmentTenure[] = [
  // =========================================================================
  // CENTRAL GOVERNMENTS
  // =========================================================================
  {
    id: 'gov-upa2',
    level: 'central',
    partyOrCoalition: 'United Progressive Alliance (UPA)',
    leader: 'Manmohan Singh',
    role: 'prime_minister',
    startDate: '2009-05-22',
    endDate: '2014-05-26',
    educationMinister: 'Kapil Sibal (2009-2012), M.M. Pallam Raju (2012-2014)',
    incidentIds: ['inc-002'],
  },
  {
    id: 'gov-nda2',
    level: 'central',
    partyOrCoalition: 'National Democratic Alliance (NDA)',
    leader: 'Narendra Modi',
    role: 'prime_minister',
    startDate: '2014-05-26',
    endDate: '2024-06-09',
    educationMinister: 'Smriti Irani (2014-2016), Prakash Javadekar (2016-2021), Dharmendra Pradhan (2021-2024)',
    incidentIds: ['inc-001', 'inc-003', 'inc-004', 'inc-005', 'inc-006', 'inc-007', 'inc-008', 'inc-009', 'inc-010', 'inc-011', 'inc-012', 'inc-013', 'inc-014', 'inc-015', 'inc-016', 'inc-017', 'inc-018', 'inc-019', 'inc-020'],
  },
  {
    id: 'gov-nda3',
    level: 'central',
    partyOrCoalition: 'National Democratic Alliance (NDA)',
    leader: 'Narendra Modi',
    role: 'prime_minister',
    startDate: '2024-06-09',
    educationMinister: 'Dharmendra Pradhan',
    incidentIds: ['inc-021', 'inc-022', 'inc-023', 'inc-024'],
  },

  // =========================================================================
  // STATE GOVERNMENTS (where relevant to incidents)
  // =========================================================================
  {
    id: 'gov-mp-bjp',
    level: 'state',
    state: 'Madhya Pradesh',
    partyOrCoalition: 'BJP',
    leader: 'Shivraj Singh Chouhan',
    role: 'chief_minister',
    startDate: '2005-11-29',
    endDate: '2018-12-17',
    incidentIds: ['inc-002'],
  },
  {
    id: 'gov-bihar-nda',
    level: 'state',
    state: 'Bihar',
    partyOrCoalition: 'NDA (JDU-BJP)',
    leader: 'Nitish Kumar',
    role: 'chief_minister',
    startDate: '2020-11-16',
    endDate: '2025-02-01',
    incidentIds: ['inc-006', 'inc-012', 'inc-019'],
  },
  {
    id: 'gov-raj-inc',
    level: 'state',
    state: 'Rajasthan',
    partyOrCoalition: 'INC',
    leader: 'Ashok Gehlot',
    role: 'chief_minister',
    startDate: '2018-12-17',
    endDate: '2023-12-15',
    incidentIds: ['inc-009', 'inc-014'],
  },
  {
    id: 'gov-hr-bjp',
    level: 'state',
    state: 'Haryana',
    partyOrCoalition: 'BJP',
    leader: 'Manohar Lal Khattar',
    role: 'chief_minister',
    startDate: '2014-10-26',
    endDate: '2024-03-12',
    incidentIds: ['inc-010'],
  },
  {
    id: 'gov-uk-bjp',
    level: 'state',
    state: 'Uttarakhand',
    partyOrCoalition: 'BJP',
    leader: 'Pushkar Singh Dhami',
    role: 'chief_minister',
    startDate: '2021-07-04',
    incidentIds: ['inc-011'],
  },
  {
    id: 'gov-hp-inc',
    level: 'state',
    state: 'Himachal Pradesh',
    partyOrCoalition: 'INC',
    leader: 'Sukhvinder Singh Sukhu',
    role: 'chief_minister',
    startDate: '2022-12-11',
    incidentIds: ['inc-013'],
  },
  {
    id: 'gov-ts-brs',
    level: 'state',
    state: 'Telangana',
    partyOrCoalition: 'BRS (TRS)',
    leader: 'K. Chandrashekar Rao',
    role: 'chief_minister',
    startDate: '2014-06-02',
    endDate: '2023-12-07',
    incidentIds: ['inc-015'],
  },
  {
    id: 'gov-up-bjp',
    level: 'state',
    state: 'Uttar Pradesh',
    partyOrCoalition: 'BJP',
    leader: 'Yogi Adityanath',
    role: 'chief_minister',
    startDate: '2022-03-25',
    incidentIds: ['inc-016', 'inc-018'],
  },
  {
    id: 'gov-jh-jmm',
    level: 'state',
    state: 'Jharkhand',
    partyOrCoalition: 'JMM-INC',
    leader: 'Champai Soren',
    role: 'chief_minister',
    startDate: '2024-02-02',
    endDate: '2024-07-28',
    incidentIds: ['inc-017'],
  },
];

export function getGovernmentById(id: string): GovernmentTenure | undefined {
  return governments.find(g => g.id === id);
}

export function getCentralGovernments(): GovernmentTenure[] {
  return governments.filter(g => g.level === 'central');
}

export function getStateGovernments(state?: string): GovernmentTenure[] {
  return governments.filter(g => g.level === 'state' && (!state || g.state === state));
}

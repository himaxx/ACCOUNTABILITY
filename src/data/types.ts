// =============================================================================
// VERIFICATION SYSTEM
// =============================================================================

export type VerificationStatus =
  | 'verified'
  | 'partially_verified'
  | 'disputed'
  | 'allegation'
  | 'under_investigation'
  | 'false_debunked'
  | 'unverified';

export const VERIFICATION_LABELS: Record<VerificationStatus, string> = {
  verified: '✓ VERIFIED',
  partially_verified: '◐ PARTIALLY VERIFIED',
  disputed: '⚠ DISPUTED',
  allegation: '⊘ ALLEGATION',
  under_investigation: '◌ UNDER INVESTIGATION',
  false_debunked: '✕ FALSE / DEBUNKED',
  unverified: '? UNVERIFIED',
};

export const VERIFICATION_COLORS: Record<VerificationStatus, string> = {
  verified: '#16a34a',
  partially_verified: '#ca8a04',
  disputed: '#ea580c',
  allegation: '#9333ea',
  under_investigation: '#2563eb',
  false_debunked: '#dc2626',
  unverified: '#6b7280',
};

// =============================================================================
// SOURCE SYSTEM
// =============================================================================

export type SourceLevel =
  | 'primary'       // Court judgments, govt notifications, parliament records
  | 'high_quality'  // The Hindu, Indian Express, Reuters, PTI, BBC
  | 'research'      // PRS, academic studies, policy orgs
  | 'secondary';    // Other news organizations

export type SourceType =
  | 'court_judgment'
  | 'government_notification'
  | 'parliament_record'
  | 'cag_report'
  | 'investigation_agency'
  | 'exam_body_notification'
  | 'ministry_release'
  | 'pib_release'
  | 'committee_report'
  | 'news_report'
  | 'research_paper'
  | 'policy_analysis'
  | 'social_media'
  | 'wikipedia'
  | 'legal_analysis'
  | 'other';

export interface Source {
  id: string;
  title: string;
  publication: string;
  sourceType: SourceType;
  sourceLevel: SourceLevel;
  url: string;
  archivedUrl?: string;
  publishedDate?: string;
  dateAccessed?: string;
  author?: string;
  excerpt?: string;
  notes?: string;
}

export interface SourcedClaim {
  claim: string;
  sourceIds: string[];
  verificationStatus: VerificationStatus;
  notes?: string;
  lastVerifiedAt?: string;
}

// =============================================================================
// INCIDENT DATA MODEL
// =============================================================================

export type ExamCategory =
  | 'medical_entrance'
  | 'engineering_entrance'
  | 'civil_services'
  | 'teaching_recruitment'
  | 'police_recruitment'
  | 'staff_selection'
  | 'state_psc'
  | 'board_exam'
  | 'military_recruitment'
  | 'university_entrance'
  | 'research_fellowship'
  | 'law_entrance'
  | 'other';

export type IncidentType =
  | 'paper_leak'
  | 'impersonation'
  | 'cyber_hack'
  | 'omr_manipulation'
  | 'grace_marks_controversy'
  | 'result_manipulation'
  | 'logistics_breach'
  | 'insider_theft'
  | 'hoax_false_alarm'
  | 'administrative_failure'
  | 'other';

export type LeakMethod =
  | 'whatsapp_telegram'
  | 'supply_chain_interception'
  | 'strongroom_theft'
  | 'insider_leak'
  | 'cyber_remote_access'
  | 'electronic_devices'
  | 'impersonation_ring'
  | 'omr_tampering'
  | 'printing_press_leak'
  | 'photography_during_handling'
  | 'digital_guess_paper'
  | 'bribery_at_center'
  | 'multiple_methods'
  | 'unknown';

export type IncidentCurrentStatus =
  | 'investigation_ongoing'
  | 'trial_ongoing'
  | 'convicted'
  | 'acquitted'
  | 'case_closed'
  | 'pending'
  | 'resolved'
  | 'unknown';

export interface AccusedPerson {
  name: string;
  role?: string;
  organization?: string;
  legalStatus: 'accused' | 'arrested' | 'chargesheeted' | 'convicted' | 'acquitted' | 'absconding' | 'unknown';
  notes?: string;
}

export interface CourtCase {
  caseName?: string;
  court: string;
  year?: number;
  outcome?: string;
  sourceIds?: string[];
}

export interface IncidentTimelineEvent {
  date?: string;
  dateApproximate?: boolean;
  label: string;
  description: string;
}

export interface Incident {
  id: string;
  slug: string;

  examName: string;
  examAbbreviation?: string;
  examCategory: ExamCategory;

  conductingBodyId: string;

  examDate?: string;
  incidentDiscoveryDate?: string;
  year: number;

  states: string[];
  cities?: string[];
  nationalOrStateLevel: 'national' | 'state';

  registeredCandidates?: number;
  registeredCandidatesApproximate?: boolean;
  appearedCandidates?: number;
  affectedCandidates?: number;

  incidentType: IncidentType;
  leakMethod: LeakMethod;

  paperLeakConfirmed: boolean | null;
  examCancelled: boolean;
  reExamConducted: boolean;

  originalExamDate?: string;
  reExamDate?: string;

  delayDays?: number;

  arrests?: number;
  chargesheets?: number;
  convictions?: number;
  acquittals?: number;

  estimatedStudentFinancialLoss?: string;

  incidentSummary: string;
  detailedDescription: string;

  governmentAtCentreId?: string;
  primeMinister?: string;
  educationMinister?: string;

  stateGovernmentId?: string;
  chiefMinister?: string;

  responsibleInstitutionIds: string[];
  investigatingAgencies: string[];

  courtCases?: CourtCase[];

  accusedPeople: AccusedPerson[];
  accusedOrganizations?: string[];

  politicalResignations?: string[];
  administrativeActions?: string[];

  governmentResponse?: string;
  studentResponse?: string;

  timeline?: IncidentTimelineEvent[];

  currentStatus: IncidentCurrentStatus;
  verificationStatus: VerificationStatus;
  lastVerifiedAt?: string;

  sourceIds: string[];
  sourcedClaims?: SourcedClaim[];
}

// =============================================================================
// INSTITUTION DATA MODEL
// =============================================================================

export interface Institution {
  id: string;
  slug: string;
  name: string;
  abbreviation: string;
  type: 'central' | 'state' | 'autonomous' | 'consortium' | 'military';
  responsibleMinistry?: string;
  state?: string;
  established?: number;
  website?: string;
  description: string;
  examsCondacted: string[];
  incidentIds: string[];
  controversies?: string[];
  reforms?: string[];
  sourceIds?: string[];
}

// =============================================================================
// GOVERNMENT DATA MODEL
// =============================================================================

export interface GovernmentTenure {
  id: string;
  level: 'central' | 'state';
  state?: string;
  partyOrCoalition: string;
  leader: string;
  role: 'prime_minister' | 'chief_minister';
  startDate: string;
  endDate?: string;
  educationMinister?: string;
  incidentIds: string[];
}

// =============================================================================
// PERSON DATA MODEL
// =============================================================================

export type PersonRole =
  | 'politician'
  | 'bureaucrat'
  | 'institution_head'
  | 'accused_mastermind'
  | 'accused_operative'
  | 'investigator'
  | 'whistleblower'
  | 'judiciary';

export interface Person {
  id: string;
  slug: string;
  name: string;
  roles: PersonRole[];
  officialRole?: string;
  organization?: string;
  tenure?: string;
  politicalResponsibility?: string;
  administrativeResponsibility?: string;
  allegations?: string[];
  legalStatus?: string;
  courtFindings?: string;
  incidentIds: string[];
  sourceIds?: string[];
  notes?: string;
}

// =============================================================================
// STATE DATA MODEL
// =============================================================================

export interface StateData {
  id: string;
  slug: string;
  name: string;
  incidentIds: string[];
}

// =============================================================================
// AGGREGATE STATISTICS
// =============================================================================

export interface AggregateStatistic {
  label: string;
  value: number | string;
  displayValue: string;
  unit?: string;
  verificationStatus: VerificationStatus;
  methodology?: string;
  incidentIds?: string[];
  sourceIds?: string[];
  lastUpdated?: string;
  notes?: string;
}

// =============================================================================
// FILTER TYPES
// =============================================================================

export interface FilterState {
  year?: number[];
  state?: string[];
  examCategory?: ExamCategory[];
  conductingBody?: string[];
  level?: ('national' | 'state')[];
  incidentType?: IncidentType[];
  cancelled?: boolean;
  reExam?: boolean;
  verificationStatus?: VerificationStatus[];
}

// =============================================================================
// NAVIGATION
// =============================================================================

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

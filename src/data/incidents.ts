import { Incident } from './types';

export const incidents: Incident[] = [
  // =========================================================================
  // 1. AIPMT 2015
  // =========================================================================
  {
    id: 'inc-001',
    slug: 'aipmt-2015',
    examName: 'All India Pre-Medical Test',
    examAbbreviation: 'AIPMT',
    examCategory: 'medical_entrance',
    conductingBodyId: 'inst-cbse',
    examDate: '2015-05-03',
    incidentDiscoveryDate: '2015-05-03',
    year: 2015,
    states: ['all-india', 'haryana'],
    nationalOrStateLevel: 'national',
    registeredCandidates: 600000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'electronic_devices',
    paperLeakConfirmed: true,
    examCancelled: true,
    reExamConducted: true,
    originalExamDate: '2015-05-03',
    reExamDate: '2015-07-25',
    delayDays: 83,
    arrests: 7,
    convictions: undefined,
    incidentSummary: 'Bluetooth micro-devices stitched into vests transmitted answer keys to candidates during the exam. Supreme Court annulled the entire examination in Tanvi Sarwal v. CBSE, forcing 6 lakh students to retake.',
    detailedDescription: 'The AIPMT 2015 marked a technological inflection point in examination fraud. Mastermind Roop Singh Dangi, operating alongside Ravi Attri, equipped candidates with specialized vests containing concealed micro-SIM devices and Bluetooth earpieces. Accomplices transmitted 90 answer keys directly to candidates inside examination halls. Rohtak Police in Haryana intercepted a vehicle recovering Bluetooth devices, data cables, and spy-camera wristwatches from individuals including two doctors and an MBBS student from PGIMS Rohtak. The Supreme Court annulled the entire exam in the landmark case Tanvi Sarwal v. CBSE, reasoning that the failure to segregate tainted from untainted candidates rendered the entire exam suspect.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    educationMinister: 'Smriti Irani',
    responsibleInstitutionIds: ['inst-cbse'],
    investigatingAgencies: ['Haryana Police', 'CBI'],
    courtCases: [
      {
        caseName: 'Tanvi Sarwal v. CBSE',
        court: 'Supreme Court of India',
        year: 2015,
        outcome: 'Entire exam annulled; re-examination ordered',
        sourceIds: ['src-001', 'src-008a', 'src-009a'],
      },
    ],
    accusedPeople: [
      { name: 'Roop Singh Dangi', role: 'Mastermind', legalStatus: 'arrested' },
      { name: 'Ravi Attri', role: 'Co-conspirator', legalStatus: 'arrested' },
    ],
    governmentResponse: 'CBSE initially resisted cancellation citing logistical challenges. After Supreme Court order, re-exam was conducted within 4 weeks under strict surveillance with emergency security protocols.',
    studentResponse: 'Six lakh students forced to retake the exam within four weeks, enduring immense psychological and financial stress.',
    timeline: [
      { date: '2015-05-03', label: 'Exam Conducted', description: 'AIPMT conducted across India' },
      { date: '2015-05-03', label: 'Leak Discovered', description: 'Rohtak Police intercept vehicle with electronic cheating devices' },
      { date: '2015-05-03', label: 'Arrests', description: 'Multiple arrests including doctors and MBBS students' },
      { date: '2015-07-25', label: 'Re-examination', description: 'Supreme Court-ordered re-exam conducted under strict surveillance' },
    ],
    currentStatus: 'resolved',
    verificationStatus: 'verified',
    sourceIds: ['src-001', 'src-008a', 'src-009a', 'src-010a'],
  },

  // =========================================================================
  // 2. VYAPAM PMT & RECRUITMENT 2008-2013
  // =========================================================================
  {
    id: 'inc-002',
    slug: 'vyapam-scam-2008-2013',
    examName: 'Vyapam PMT & Recruitment Examinations',
    examAbbreviation: 'Vyapam',
    examCategory: 'medical_entrance',
    conductingBodyId: 'inst-mppeb',
    year: 2013,
    states: ['madhya-pradesh'],
    nationalOrStateLevel: 'state',
    registeredCandidates: undefined,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'multiple_methods',
    paperLeakConfirmed: true,
    examCancelled: false,
    reExamConducted: false,
    arrests: 2500,
    chargesheets: 3100,
    convictions: 90,
    incidentSummary: 'Industrial-scale fraud spanning 13 exams over 5 years. Methods included impersonation, OMR manipulation, and engineered seating. Over 45 linked individuals died under mysterious circumstances. CBI probe ordered by Supreme Court in 2015.',
    detailedDescription: 'The Vyapam Scam remains the darkest chapter in India\'s educational history. Between 2008 and 2013, the Madhya Pradesh Professional Examination Board (MPPEB/Vyapam) conducted 13 different entrance and recruitment exams that were systematically compromised. The syndicate operated via impersonation (brilliant students hired for ₹50K-₹1L to take exams for wealthy candidates who paid up to ₹50L), engineered seating (bribed officials strategically seated paying candidates next to brilliant "dummy" candidates), and OMR manipulation (candidates instructed to leave sheets blank while corrupt officials filled in correct answers inside the strongroom). The racket was led by Jagdish Sagar and Dr. Sanjeev Shilpakar with connivance of Vyapam controller Pankaj Trivedi. Former Higher Education Minister Laxmikant Sharma was jailed. Over 45 individuals linked to the scam died under mysterious circumstances, including student Namrata Damor, journalist Akshay Singh, and Governor\'s son Shailesh Yadav.',
    governmentAtCentreId: 'gov-upa2',
    primeMinister: 'Manmohan Singh',
    stateGovernmentId: 'gov-mp-bjp',
    chiefMinister: 'Shivraj Singh Chouhan',
    responsibleInstitutionIds: ['inst-mppeb'],
    investigatingAgencies: ['STF (MP)', 'CBI'],
    courtCases: [
      {
        court: 'Supreme Court of India',
        year: 2015,
        outcome: 'Probe transferred to CBI; 154 cases pursued, 3100+ chargesheeted, ~90 convictions (mostly low-level operators)',
      },
    ],
    accusedPeople: [
      { name: 'Jagdish Sagar', role: 'Mastermind/Operator', legalStatus: 'arrested' },
      { name: 'Pankaj Trivedi', role: 'Vyapam Controller', legalStatus: 'arrested' },
      { name: 'Laxmikant Sharma', role: 'Former Higher Education Minister', legalStatus: 'arrested', notes: 'Jailed but controversially given clean chit by CBI in 2019 citing "lack of evidence"' },
      { name: 'Dr. Sanjeev Shilpakar', role: 'Operator', legalStatus: 'arrested' },
    ],
    politicalResignations: [],
    governmentResponse: 'Chief Minister Shivraj Singh Chouhan resisted calls for resignation. Supreme Court transferred probe to CBI in 2015.',
    studentResponse: 'Millions affected over 5 years. Multiple whistleblowers faced harassment and abduction attempts.',
    currentStatus: 'trial_ongoing',
    verificationStatus: 'verified',
    sourceIds: ['src-045', 'src-046', 'src-047', 'src-051', 'src-052'],
  },

  // =========================================================================
  // 3. SSC MTS 2017
  // =========================================================================
  {
    id: 'inc-003',
    slug: 'ssc-mts-2017',
    examName: 'SSC Multi-Tasking Staff',
    examAbbreviation: 'SSC MTS',
    examCategory: 'staff_selection',
    conductingBodyId: 'inst-ssc',
    examDate: '2017-04-30',
    incidentDiscoveryDate: '2017-04-30',
    year: 2017,
    states: ['all-india'],
    nationalOrStateLevel: 'national',
    registeredCandidates: 7000000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'whatsapp_telegram',
    paperLeakConfirmed: true,
    examCancelled: true,
    reExamConducted: true,
    incidentSummary: 'Question paper and answer keys circulated on Facebook and WhatsApp before the afternoon shift. Exposed by Neetu Singh of KD Campus coaching institute. SSC permanently abandoned pen-and-paper mode, transitioning to Computer-Based Testing.',
    detailedDescription: 'The SSC MTS 2017 attracted over 70 lakh applicants for 8,300 junior positions. Prior to the afternoon shift on April 30, 2017, the question paper and answer keys were circulated on Facebook and WhatsApp. The discovery was driven by civilian whistleblowing — Neetu Singh, director of KD Campus, uploaded images of the leaked paper on Facebook and directly tagged the SSC and the PMO. The SSC cancelled the afternoon session immediately. Delhi Police Crime Branch busted the WhatsApp-operated racket. The government scrapped all five days of the OMR-based examination. The SSC permanently abandoned the pen-and-paper mode for MTS, transitioning to Computer-Based Testing (CBT).',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    educationMinister: 'Prakash Javadekar',
    responsibleInstitutionIds: ['inst-ssc'],
    investigatingAgencies: ['Delhi Police Crime Branch'],
    accusedPeople: [
      { name: 'Unidentified nexus', role: 'Paper leak operators', legalStatus: 'unknown' },
    ],
    governmentResponse: 'SSC acknowledged compromise. All five days of OMR-based examination scrapped. SSC permanently transitioned MTS exam to Computer-Based Testing.',
    studentResponse: 'Severe delay in recruitment timeline for millions of job seekers.',
    currentStatus: 'resolved',
    verificationStatus: 'verified',
    sourceIds: ['src-015', 'src-016', 'src-017', 'src-018'],
  },

  // =========================================================================
  // 4. SSC CGL 2017
  // =========================================================================
  {
    id: 'inc-004',
    slug: 'ssc-cgl-2017',
    examName: 'SSC Combined Graduate Level',
    examAbbreviation: 'SSC CGL',
    examCategory: 'staff_selection',
    conductingBodyId: 'inst-ssc',
    year: 2017,
    states: ['all-india'],
    nationalOrStateLevel: 'national',
    registeredCandidates: 3000000,
    registeredCandidatesApproximate: true,
    incidentType: 'cyber_hack',
    leakMethod: 'cyber_remote_access',
    paperLeakConfirmed: null,
    examCancelled: false,
    reExamConducted: false,
    incidentSummary: 'Remote access software allegedly used to solve CBT papers with widespread screen-sharing allegations. Massive protests followed. CBI probe ordered and Supreme Court intervened, but results were eventually declared.',
    detailedDescription: 'The SSC CGL 2017 was plagued by allegations of remote access software being used to solve Computer-Based Test papers, with widespread screen-sharing allegations. Organised solving syndicates were reportedly involved. The controversy triggered massive protests, a CBI probe was ordered, and the Supreme Court intervened. However, the results were eventually declared.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    educationMinister: 'Prakash Javadekar',
    responsibleInstitutionIds: ['inst-ssc'],
    investigatingAgencies: ['CBI'],
    courtCases: [
      {
        court: 'Supreme Court of India',
        outcome: 'Intervened but results eventually declared',
      },
    ],
    accusedPeople: [
      { name: 'Organised solving syndicates', role: 'Operators', legalStatus: 'unknown' },
    ],
    governmentResponse: 'CBI probe ordered. Supreme Court intervened but allowed results to stand.',
    studentResponse: 'Massive protests demanding cancellation and re-examination.',
    currentStatus: 'resolved',
    verificationStatus: 'partially_verified',
    sourceIds: ['src-006a'],
  },

  // =========================================================================
  // 5. CBSE CLASS 10 MATHS & CLASS 12 ECONOMICS 2018
  // =========================================================================
  {
    id: 'inc-005',
    slug: 'cbse-board-leak-2018',
    examName: 'CBSE Class 10 Maths & Class 12 Economics',
    examCategory: 'board_exam',
    conductingBodyId: 'inst-cbse',
    examDate: '2018-03-26',
    year: 2018,
    states: ['delhi', 'himachal-pradesh'],
    nationalOrStateLevel: 'national',
    registeredCandidates: 2800000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'whatsapp_telegram',
    paperLeakConfirmed: true,
    examCancelled: true,
    reExamConducted: true,
    incidentSummary: 'Hand-written question papers circulated via WhatsApp hours before the exam from a compromised bank vault. Re-exam held for Class 12 Economics; Class 10 Maths re-exam ultimately scrapped by the government.',
    detailedDescription: 'In March 2018, hand-written copies of CBSE Class 10 Mathematics and Class 12 Economics question papers were circulated via WhatsApp hours before the examinations. The leak originated from a compromised bank vault. The key accused included Rakesh Kumar (Centre Superintendent at DAV Una, Himachal Pradesh), Amit, and Ashok. A re-exam was held for Class 12 Economics, while the Class 10 Maths re-exam was ultimately scrapped by the government. Approximately 28 lakh candidates were affected.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    educationMinister: 'Prakash Javadekar',
    responsibleInstitutionIds: ['inst-cbse'],
    investigatingAgencies: ['Delhi Police'],
    accusedPeople: [
      { name: 'Rakesh Kumar', role: 'Centre Superintendent, DAV Una', legalStatus: 'arrested' },
      { name: 'Amit', legalStatus: 'arrested' },
      { name: 'Ashok', legalStatus: 'arrested' },
    ],
    governmentResponse: 'Re-exam held for Class 12 Economics. Class 10 Maths re-exam was scrapped.',
    currentStatus: 'resolved',
    verificationStatus: 'verified',
    sourceIds: ['src-014', 'src-010a'],
  },

  // =========================================================================
  // 6. BIHAR BOARD CLASS 10 SOCIAL SCIENCE 2021
  // =========================================================================
  {
    id: 'inc-006',
    slug: 'bihar-board-class10-2021',
    examName: 'Bihar Board Class 10 Social Science',
    examCategory: 'board_exam',
    conductingBodyId: 'inst-bseb',
    examDate: '2021-02-19',
    year: 2021,
    states: ['bihar'],
    nationalOrStateLevel: 'state',
    registeredCandidates: 840000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'photography_during_handling',
    paperLeakConfirmed: true,
    examCancelled: true,
    reExamConducted: true,
    reExamDate: '2021-03-08',
    incidentSummary: 'A contractual bank employee photographed the paper inside an SBI branch and shared it via WhatsApp. First shift cancelled and re-examination conducted on March 8, 2021.',
    detailedDescription: 'The Bihar Board Class 10 Social Science exam on February 19, 2021 was compromised when Vikas Kumar, a contractual employee at SBI Jhajha branch, photographed the question paper inside the bank and shared it via WhatsApp. Shashikant Chaudhary was also involved. The first shift was cancelled immediately and a re-examination was conducted on March 8, 2021.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    stateGovernmentId: 'gov-bihar-nda',
    chiefMinister: 'Nitish Kumar',
    responsibleInstitutionIds: ['inst-bseb'],
    investigatingAgencies: ['Bihar Police'],
    accusedPeople: [
      { name: 'Vikas Kumar', role: 'SBI Jhajha contractual employee', legalStatus: 'arrested' },
      { name: 'Shashikant Chaudhary', legalStatus: 'arrested' },
    ],
    currentStatus: 'resolved',
    verificationStatus: 'partially_verified',
    sourceIds: ['src-010a', 'src-014'],
  },

  // =========================================================================
  // 7. ARMY RECRUITMENT EXAM 2021
  // =========================================================================
  {
    id: 'inc-007',
    slug: 'army-recruitment-2021',
    examName: 'Army Recruitment Exam (General Duty)',
    examCategory: 'military_recruitment',
    conductingBodyId: 'inst-army',
    examDate: '2021-02-28',
    year: 2021,
    states: ['all-india', 'maharashtra'],
    cities: ['Secunderabad', 'Delhi Cantonment'],
    nationalOrStateLevel: 'national',
    incidentType: 'paper_leak',
    leakMethod: 'printing_press_leak',
    paperLeakConfirmed: true,
    examCancelled: true,
    reExamConducted: false,
    incidentSummary: 'Military officers leaked the written exam from the Army Recruitment Office printing press in Secunderabad. Separate bribery operation at Base Hospital cleared rejected candidates. CBI prosecuted 23 military personnel including 6 Lt Colonels.',
    detailedDescription: 'The Army entrance exam for general duty personnel was compromised by a syndicate operating entirely within the military hierarchy. Lt Col MVSNA Bhagwan of the Army Air Defence Corps masterminded the operation. Officers at the Base Hospital in Delhi Cantonment accepted bribes to clear medically rejected candidates, while a separate panel in charge of printing at the Army Recruitment Office in Secunderabad leaked the written exams. Military intelligence intercepted information regarding the bribery, leading the CBI to uncover the impending paper leak. The exam was cancelled before commencement. CBI registered cases against 23 individuals including six Lieutenant Colonels, two Majors, and several NCOs. The money trail exceeded ₹50 lakh.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    responsibleInstitutionIds: ['inst-army'],
    investigatingAgencies: ['CBI', 'Military Intelligence'],
    arrests: 23,
    accusedPeople: [
      { name: 'Lt Col MVSNA Bhagwan', role: 'Mastermind, Army Air Defence Corps', legalStatus: 'arrested' },
      { name: 'Lt Col Surendra Singh', role: 'Military officer', legalStatus: 'arrested' },
    ],
    governmentResponse: 'Exam cancelled prior to commencement. Indian Army tightened internal vetting and moved toward externalized testing mechanisms.',
    currentStatus: 'trial_ongoing',
    verificationStatus: 'verified',
    sourceIds: ['src-020', 'src-034', 'src-004a'],
  },

  // =========================================================================
  // 8. JEE MAIN SEPT 2021
  // =========================================================================
  {
    id: 'inc-008',
    slug: 'jee-main-2021',
    examName: 'Joint Entrance Examination Main',
    examAbbreviation: 'JEE Main',
    examCategory: 'engineering_entrance',
    conductingBodyId: 'inst-nta',
    examDate: '2021-09-01',
    year: 2021,
    states: ['all-india', 'haryana'],
    cities: ['Sonepat'],
    nationalOrStateLevel: 'national',
    registeredCandidates: 1000000,
    registeredCandidatesApproximate: true,
    incidentType: 'cyber_hack',
    leakMethod: 'cyber_remote_access',
    paperLeakConfirmed: true,
    examCancelled: false,
    reExamConducted: false,
    arrests: 7,
    incidentSummary: 'Directors of Affinity Education Pvt Ltd installed hidden remote-desktop software at a Sonepat exam centre, allowing external solvers to take control of candidate terminals and answer questions live during the exam. CBI arrested 7 individuals.',
    detailedDescription: 'The integrity of JEE Main\'s Computer-Based Test was shattered by a cyber-breach. Directors of Noida-based Affinity Education Pvt Ltd — Siddharth Krishna and Vishambhar Mani Tripathi — charged candidates ₹12-15 lakh to guarantee admission into top NITs. They bribed exam centre supervisors in Sonepat, Haryana, to compromise the local network. Hidden remote-desktop software allowed external "solvers" to take control of candidates\' terminals and answer questions live. Cyber-intelligence algorithms flagged abnormal network routing. CBI raided 20 locations and arrested 7 individuals. A special CBI court granted bail to accused Ajinkya Patil under the condition that he drop a "pin on Google Maps" for continuous live location sharing with the investigating officer. The NTA barred specific candidates but did not cancel the nationwide exam.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    educationMinister: 'Dharmendra Pradhan',
    responsibleInstitutionIds: ['inst-nta'],
    investigatingAgencies: ['CBI'],
    accusedPeople: [
      { name: 'Siddharth Krishna', role: 'Director, Affinity Education Pvt Ltd', legalStatus: 'arrested' },
      { name: 'Vishambhar Mani Tripathi', role: 'Director, Affinity Education Pvt Ltd', legalStatus: 'arrested' },
      { name: 'Ajinkya Patil', role: 'Employee', legalStatus: 'arrested', notes: 'Granted bail with Google Maps live-location condition' },
    ],
    accusedOrganizations: ['Affinity Education Pvt Ltd'],
    governmentResponse: 'NTA barred specific candidates but did not cancel the nationwide exam. Implemented stricter network firewalls and biometric audits.',
    currentStatus: 'trial_ongoing',
    verificationStatus: 'verified',
    sourceIds: ['src-019', 'src-021'],
  },

  // =========================================================================
  // 9. REET 2021
  // =========================================================================
  {
    id: 'inc-009',
    slug: 'reet-2021',
    examName: 'Rajasthan Eligibility Examination for Teachers',
    examAbbreviation: 'REET',
    examCategory: 'teaching_recruitment',
    conductingBodyId: 'inst-rbse',
    examDate: '2021-09-26',
    year: 2021,
    states: ['rajasthan'],
    cities: ['Jaipur'],
    nationalOrStateLevel: 'state',
    registeredCandidates: 2000000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'strongroom_theft',
    paperLeakConfirmed: true,
    examCancelled: true,
    reExamConducted: true,
    arrests: 126,
    incidentSummary: 'Physical question paper stolen from the Shiksha Sankul strongroom in Jaipur two days before the exam. Sold for ₹4-15 lakh per candidate. SOG arrested 126 individuals. RBSE Chairman D.P. Jaroli sacked.',
    detailedDescription: 'REET 2021 saw roughly 20 lakh candidates competing. The physical question paper was stolen directly from the Shiksha Sankul (Education Department\'s central building) strongroom in Jaipur two days before the exam. Ramkripal Meena, employed by the district coordinator for paper security, pilfered the document and sold it to Udaram Vishnoi. Junior engineer Prithviraj Meena acted as a key distributor, selling the paper for ₹4 lakh per head. Discovery occurred on exam morning when police found the paper on mobile phones of candidates outside centers. Chief Minister Ashok Gehlot sacked RBSE Chairman D.P. Jaroli and suspended multiple officers. SOG arrested 126 people. ED launched a money laundering probe. The Level 2 exam was entirely scrapped and re-conducted. Rajasthan enacted a stringent anti-cheating law in 2022.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    stateGovernmentId: 'gov-raj-inc',
    chiefMinister: 'Ashok Gehlot',
    responsibleInstitutionIds: ['inst-rbse'],
    investigatingAgencies: ['SOG (Rajasthan Police)', 'Enforcement Directorate'],
    accusedPeople: [
      { name: 'Ramkripal Meena', role: 'District coordinator employee', legalStatus: 'arrested' },
      { name: 'Udaram Vishnoi', role: 'Buyer/distributor', legalStatus: 'arrested' },
      { name: 'Prithviraj Meena', role: 'Junior Engineer, key distributor', legalStatus: 'arrested' },
      { name: 'D.P. Jaroli', role: 'RBSE Chairman', legalStatus: 'arrested', notes: 'Sacked from position' },
    ],
    politicalResignations: [],
    administrativeActions: ['RBSE Chairman D.P. Jaroli sacked', 'Multiple state administrative and police officers suspended'],
    governmentResponse: 'CM Ashok Gehlot sacked RBSE Chairman. SOG launched sweeping crackdown. Rajasthan enacted anti-cheating law in 2022.',
    currentStatus: 'trial_ongoing',
    verificationStatus: 'verified',
    sourceIds: ['src-022', 'src-023', 'src-024', 'src-025'],
  },

  // =========================================================================
  // 10. HARYANA POLICE CONSTABLE 2021
  // =========================================================================
  {
    id: 'inc-010',
    slug: 'haryana-police-constable-2021',
    examName: 'Haryana Police Constable Recruitment',
    examCategory: 'police_recruitment',
    conductingBodyId: 'inst-hssc',
    examDate: '2021-08-07',
    year: 2021,
    states: ['haryana'],
    nationalOrStateLevel: 'state',
    registeredCandidates: 830000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'printing_press_leak',
    paperLeakConfirmed: true,
    examCancelled: true,
    reExamConducted: true,
    arrests: 167,
    incidentSummary: 'Paper leaked from a Jammu-based printing press and distributed via WhatsApp and coaching centers. Exam cancelled on day 1. 167 individuals arrested.',
    detailedDescription: 'The Haryana Police Constable recruitment exam on August 7, 2021 was compromised when the paper was leaked from a Jammu-based printing press and distributed via WhatsApp and coaching centers. Key accused included Ramesh, Narendra, Pawan Kumar, and Sandeep. The exam was cancelled on day 1 and re-conducted later. A total of 167 individuals were arrested.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    stateGovernmentId: 'gov-hr-bjp',
    chiefMinister: 'Manohar Lal Khattar',
    responsibleInstitutionIds: ['inst-hssc'],
    investigatingAgencies: ['Haryana Police', 'CIA Kaithal'],
    accusedPeople: [
      { name: 'Ramesh', legalStatus: 'arrested' },
      { name: 'Narendra', legalStatus: 'arrested' },
      { name: 'Pawan Kumar', legalStatus: 'arrested' },
      { name: 'Sandeep', legalStatus: 'arrested' },
    ],
    currentStatus: 'trial_ongoing',
    verificationStatus: 'partially_verified',
    sourceIds: ['src-072'],
  },

  // =========================================================================
  // 11. UKSSSC GRADUATE LEVEL 2021
  // =========================================================================
  {
    id: 'inc-011',
    slug: 'uksssc-graduate-2021',
    examName: 'UKSSSC Graduate Level Examination',
    examCategory: 'state_psc',
    conductingBodyId: 'inst-uksssc',
    examDate: '2021-12-01',
    year: 2021,
    states: ['uttarakhand'],
    nationalOrStateLevel: 'state',
    registeredCandidates: 250000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'insider_leak',
    paperLeakConfirmed: true,
    examCancelled: true,
    reExamConducted: false,
    arrests: 56,
    incidentSummary: 'Director of private tech vendor RMS Technosolutions leaked the paper in collusion with mafia kingpin. 200 candidates permanently debarred. Uttarakhand enacted anti-cheating law mandating life imprisonment.',
    detailedDescription: 'The UKSSSC Graduate Level exam in December 2021 affected approximately 2.5 lakh candidates. The state had contracted Lucknow-based RMS Technosolutions to manage the exam process. Its director, Rajesh Kumar Chauhan, betrayed his mandate by colluding with known mafia kingpin Sayeed Sadiq Moosa, leaking the paper for ₹15 lakh per candidate. The STF uncovered rampant rigging across multiple exams. UKSSSC was forced to cancel secretariat guard, graduate level, and forester examinations. STF arrested 56 individuals and invoked the UP Gangsters Act to confiscate properties. The state enacted the Uttarakhand Anti-Cheating Law (2023) mandating life imprisonment and ₹10 crore fines for paper leak mafias.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    stateGovernmentId: 'gov-uk-bjp',
    chiefMinister: 'Pushkar Singh Dhami',
    responsibleInstitutionIds: ['inst-uksssc'],
    investigatingAgencies: ['STF (Uttarakhand)'],
    accusedPeople: [
      { name: 'Sayeed Sadiq Moosa', role: 'Mafia kingpin', legalStatus: 'arrested' },
      { name: 'Rajesh Kumar Chauhan', role: 'Director, RMS Technosolutions', legalStatus: 'arrested' },
    ],
    accusedOrganizations: ['RMS Technosolutions'],
    administrativeActions: ['200 candidates permanently debarred', 'Future exams entrusted to UKPSC'],
    governmentResponse: 'State government entrusted future exams to UKPSC. Enacted Uttarakhand Anti-Cheating Law (2023) with life imprisonment and ₹10 crore fines.',
    studentResponse: 'Violent protests in Dehradun. Youth clashed with police over systemic corruption.',
    currentStatus: 'trial_ongoing',
    verificationStatus: 'verified',
    sourceIds: ['src-035', 'src-036'],
  },

  // =========================================================================
  // 12. BPSC 67TH CCE 2022
  // =========================================================================
  {
    id: 'inc-012',
    slug: 'bpsc-67th-cce-2022',
    examName: 'BPSC 67th Combined Competitive Exam (Prelims)',
    examAbbreviation: 'BPSC 67th CCE',
    examCategory: 'state_psc',
    conductingBodyId: 'inst-bpsc',
    examDate: '2022-05-08',
    year: 2022,
    states: ['bihar'],
    cities: ['Arrah'],
    nationalOrStateLevel: 'state',
    registeredCandidates: 600000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'insider_leak',
    paperLeakConfirmed: true,
    examCancelled: true,
    reExamConducted: true,
    incidentSummary: 'Paper leaked from Veer Kunwar Singh College, Arrah, and circulated on Telegram minutes before the exam. Cancelled on exam day and re-conducted.',
    detailedDescription: 'The BPSC 67th CCE Prelims on May 8, 2022 was compromised when the paper was leaked from Veer Kunwar Singh College, Arrah, and circulated on Telegram minutes before the exam. The exam was cancelled on exam day and re-conducted. The Economic Offences Unit (EOU) investigated the case.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    stateGovernmentId: 'gov-bihar-nda',
    chiefMinister: 'Nitish Kumar',
    responsibleInstitutionIds: ['inst-bpsc'],
    investigatingAgencies: ['EOU (Bihar Police)'],
    accusedPeople: [
      { name: 'Unidentified local officials', legalStatus: 'unknown' },
    ],
    currentStatus: 'investigation_ongoing',
    verificationStatus: 'partially_verified',
    sourceIds: ['src-039'],
  },

  // =========================================================================
  // 13. HPSSC JOA (IT) 2022
  // =========================================================================
  {
    id: 'inc-013',
    slug: 'hpssc-joa-it-2022',
    examName: 'HPSSC Junior Office Assistant (IT) & Others',
    examAbbreviation: 'HPSSC JOA',
    examCategory: 'state_psc',
    conductingBodyId: 'inst-hpssc',
    examDate: '2022-12-23',
    year: 2022,
    states: ['himachal-pradesh'],
    nationalOrStateLevel: 'state',
    registeredCandidates: 150000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'insider_leak',
    paperLeakConfirmed: true,
    examCancelled: true,
    reExamConducted: false,
    arrests: 10,
    incidentSummary: 'Senior Superintendent Uma Azad routinely stole papers from the secrecy branch vault and sold them via family members. Caught red-handed with solved papers and ₹2.5 lakh cash. HPSSC completely dissolved by the state government.',
    detailedDescription: 'The HPSSC was meant to be Himachal Pradesh\'s premier recruitment body. Investigations revealed that Senior Superintendent Uma Azad routinely stole question papers from the confidential vault and sold them via her sons and local agents for lakhs of rupees. A candidate for the JOA (IT) exam was offered the paper and approached the State Vigilance and Anti-Corruption Bureau. A trap on December 23, 2022 caught Uma Azad red-handed with solved papers and ₹2.5 lakh in cash. The SIT detected irregularities in at least 11 different exams over three years. The state government suspended the HPSSC and completely dissolved it in February 2023. Former Secretary Jitender Kanwar was also named as accused. Thousands of youths had their exam results indefinitely frozen.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    stateGovernmentId: 'gov-hp-inc',
    chiefMinister: 'Sukhvinder Singh Sukhu',
    responsibleInstitutionIds: ['inst-hpssc'],
    investigatingAgencies: ['State Vigilance and Anti-Corruption Bureau', 'SIT (Himachal Pradesh)'],
    accusedPeople: [
      { name: 'Uma Azad', role: 'Senior Superintendent, HPSSC Secrecy Branch', legalStatus: 'arrested' },
      { name: 'Jitender Kanwar', role: 'Former HPSSC Secretary', legalStatus: 'accused' },
      { name: 'Neetu Dogra', role: 'Local agent', legalStatus: 'arrested' },
    ],
    administrativeActions: ['HPSSC suspended', 'HPSSC completely dissolved in February 2023', 'Pending recruitments transferred to HPPSC'],
    governmentResponse: 'State government immediately suspended HPSSC, then completely dissolved it in February 2023. All pending recruitment processes transferred to HPPSC.',
    currentStatus: 'trial_ongoing',
    verificationStatus: 'verified',
    sourceIds: ['src-029', 'src-030', 'src-031'],
  },

  // =========================================================================
  // 14. RPSC 2ND GRADE TEACHER 2022
  // =========================================================================
  {
    id: 'inc-014',
    slug: 'rpsc-2nd-grade-teacher-2022',
    examName: 'RPSC 2nd Grade Teacher',
    examCategory: 'teaching_recruitment',
    conductingBodyId: 'inst-rpsc',
    examDate: '2022-12-24',
    year: 2022,
    states: ['rajasthan'],
    nationalOrStateLevel: 'state',
    registeredCandidates: 1200000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'supply_chain_interception',
    paperLeakConfirmed: true,
    examCancelled: true,
    reExamConducted: true,
    reExamDate: '2023-01-29',
    incidentSummary: 'Paper solved on a moving private bus hours before the exam and sold for ₹10 lakh per candidate. GK paper cancelled and re-conducted on January 29, 2023.',
    detailedDescription: 'The RPSC 2nd Grade Teacher exam on December 24, 2022 was compromised when the paper was solved on a moving private bus hours before the exam and sold for ₹10 lakh per candidate. Key accused included Suresh Bishnoi, Bhupi Saran, and Suresh Dhaka. The GK paper was cancelled and re-conducted on January 29, 2023.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    stateGovernmentId: 'gov-raj-inc',
    chiefMinister: 'Ashok Gehlot',
    responsibleInstitutionIds: ['inst-rpsc'],
    investigatingAgencies: ['Rajasthan Police'],
    accusedPeople: [
      { name: 'Suresh Bishnoi', legalStatus: 'arrested' },
      { name: 'Bhupi Saran', legalStatus: 'arrested' },
      { name: 'Suresh Dhaka', legalStatus: 'arrested' },
    ],
    currentStatus: 'trial_ongoing',
    verificationStatus: 'partially_verified',
    sourceIds: ['src-010a'],
  },

  // =========================================================================
  // 15. TSPSC AE & GROUP 1 2023
  // =========================================================================
  {
    id: 'inc-015',
    slug: 'tspsc-ae-group1-2023',
    examName: 'TSPSC AE & Group 1 Examinations',
    examCategory: 'state_psc',
    conductingBodyId: 'inst-tspsc',
    examDate: '2023-03-01',
    year: 2023,
    states: ['telangana'],
    nationalOrStateLevel: 'state',
    registeredCandidates: 380000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'cyber_remote_access',
    paperLeakConfirmed: true,
    examCancelled: true,
    reExamConducted: false,
    arrests: 19,
    incidentSummary: 'Outsourced network admin hacked confidential computers using stored IP addresses to steal paper passwords. Papers transferred to pen drive and sold for ₹5-13.5 lakh. ED initiated PMLA probe.',
    detailedDescription: 'In March 2023, TSPSC faced an unprecedented internal data breach compromising exams for Assistant Engineers, Town Planning Building Overseers, and Group 1 officers affecting approximately 3.8 lakh aspirants. Outsourced network admin Atla Raja Shekar Reddy possessed IP addresses of all TSPSC computers. He collaborated with ASO Pulidindi Praveen Kumar. The duo stole passwords to the confidential section\'s computer, transferred papers to a pen drive, and sold them for ₹5-13.5 lakh. The breach was discovered through police surveillance and candidate tip-offs regarding unusually high scores. SIT arrested 19 individuals. ED initiated a PMLA probe. TSPSC chairman and secretary were interrogated, leading to a complete structural overhaul.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    stateGovernmentId: 'gov-ts-brs',
    chiefMinister: 'K. Chandrashekar Rao',
    responsibleInstitutionIds: ['inst-tspsc'],
    investigatingAgencies: ['SIT (Telangana)', 'Enforcement Directorate'],
    accusedPeople: [
      { name: 'Pulidindi Praveen Kumar', role: 'Assistant Section Officer, TSPSC', legalStatus: 'arrested' },
      { name: 'Atla Raja Shekar Reddy', role: 'Outsourced network admin', legalStatus: 'arrested' },
      { name: 'Renuka', role: 'School teacher (middleman)', legalStatus: 'arrested' },
    ],
    administrativeActions: ['TSPSC chairman and secretary interrogated', 'Complete structural overhaul of IT infrastructure and security protocols'],
    governmentResponse: 'State government cancelled affected exams. Complete structural overhaul of TSPSC IT infrastructure.',
    currentStatus: 'trial_ongoing',
    verificationStatus: 'verified',
    sourceIds: ['src-027', 'src-028'],
  },

  // =========================================================================
  // 16. UP POLICE CONSTABLE 2024
  // =========================================================================
  {
    id: 'inc-016',
    slug: 'up-police-constable-2024',
    examName: 'UP Police Constable Recruitment',
    examCategory: 'police_recruitment',
    conductingBodyId: 'inst-upprpb',
    examDate: '2024-02-17',
    year: 2024,
    states: ['uttar-pradesh'],
    nationalOrStateLevel: 'state',
    registeredCandidates: 4800000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'supply_chain_interception',
    paperLeakConfirmed: true,
    examCancelled: true,
    reExamConducted: true,
    arrests: 396,
    incidentSummary: 'Paper leaked during transit when TCI Express logistics employees were bribed to photograph papers from transport boxes. Images proliferated on Telegram and WhatsApp. CM ordered re-exam. STF arrested 396+ individuals across multiple states.',
    detailedDescription: 'One of the world\'s largest single recruitment drives with ~48 lakh candidates for 60,000 posts. The printing press subcontracted transportation to TCI Express in Ahmedabad. Ravi Attri and Rajeev Nayan Mishra — veteran criminals out on bail — bribed TCI Express employees (Abhishek Shukla, Shivam Giri, Rohit Kumar Pandey) for ₹15-20 lakh each to photograph papers from transport boxes. Images rapidly proliferated on Telegram and WhatsApp hours before respective shifts. Following massive civic unrest, CM Yogi Adityanath cancelled the exam and ordered re-examination within 6 months. UP STF launched a sweeping crackdown registering 178 FIRs and arresting 396 individuals, including Delhi Police constables involved in solving the paper at a Gurugram resort.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    educationMinister: 'Dharmendra Pradhan',
    stateGovernmentId: 'gov-up-bjp',
    chiefMinister: 'Yogi Adityanath',
    responsibleInstitutionIds: ['inst-upprpb'],
    investigatingAgencies: ['STF (UP)', 'UP Police'],
    accusedPeople: [
      { name: 'Ravi Attri', role: 'Mastermind (veteran paper leak criminal)', legalStatus: 'arrested' },
      { name: 'Rajeev Nayan Mishra', role: 'Mastermind (veteran paper leak criminal)', legalStatus: 'arrested' },
      { name: 'Abhishek Shukla', role: 'TCI Express employee', legalStatus: 'arrested' },
      { name: 'Shivam Giri', role: 'TCI Express employee', legalStatus: 'arrested' },
      { name: 'Rohit Kumar Pandey', role: 'TCI Express employee', legalStatus: 'arrested' },
    ],
    accusedOrganizations: ['TCI Express'],
    governmentResponse: 'CM Yogi Adityanath cancelled the examination and ordered re-examination within 6 months.',
    studentResponse: 'Massive civic unrest and student protests across Uttar Pradesh.',
    currentStatus: 'trial_ongoing',
    verificationStatus: 'verified',
    sourceIds: ['src-012', 'src-013'],
  },

  // =========================================================================
  // 17. JSSC CGL 2024
  // =========================================================================
  {
    id: 'inc-017',
    slug: 'jssc-cgl-2024',
    examName: 'JSSC Combined Graduate Level',
    examAbbreviation: 'JSSC CGL',
    examCategory: 'state_psc',
    conductingBodyId: 'inst-jssc',
    examDate: '2024-01-28',
    year: 2024,
    states: ['jharkhand'],
    nationalOrStateLevel: 'state',
    registeredCandidates: 650000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'whatsapp_telegram',
    paperLeakConfirmed: true,
    examCancelled: true,
    reExamConducted: true,
    reExamDate: '2024-09-01',
    incidentSummary: 'Paper 3 (General Knowledge) answer keys circulated on WhatsApp hours before the shift. Shift 3 cancelled. Massive protests. Exam ultimately re-held in September 2024.',
    detailedDescription: 'The JSSC CGL exam on January 28, 2024 was compromised when Paper 3 (General Knowledge) answer keys were widely circulated on WhatsApp hours before the shift. Key accused included Vinay Shah (alias Harihar Singh) and IRB Jawans. Shift 3 was cancelled. Massive protests followed. The exam was ultimately re-held in September 2024.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    stateGovernmentId: 'gov-jh-jmm',
    chiefMinister: 'Champai Soren',
    responsibleInstitutionIds: ['inst-jssc'],
    investigatingAgencies: ['Jharkhand Police'],
    accusedPeople: [
      { name: 'Vinay Shah', role: 'Alias Harihar Singh', legalStatus: 'arrested' },
      { name: 'IRB Jawans', role: 'Police personnel involved', legalStatus: 'arrested' },
    ],
    studentResponse: 'Massive protests demanding cancellation and fresh examination.',
    currentStatus: 'resolved',
    verificationStatus: 'partially_verified',
    sourceIds: ['src-014'],
  },

  // =========================================================================
  // 18. UP BOARD CLASS 12 2024
  // =========================================================================
  {
    id: 'inc-018',
    slug: 'up-board-class12-2024',
    examName: 'UP Board Class 12 (Maths/Biology)',
    examCategory: 'board_exam',
    conductingBodyId: 'inst-upmsp',
    examDate: '2024-02-29',
    year: 2024,
    states: ['uttar-pradesh'],
    cities: ['Agra'],
    nationalOrStateLevel: 'state',
    registeredCandidates: 2500000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'photography_during_handling',
    paperLeakConfirmed: null,
    examCancelled: false,
    reExamConducted: false,
    incidentSummary: 'Photos taken by a computer operator and posted to "All Principals Agra" WhatsApp group during the exam. Board ruled it an isolated impersonation attempt, not a systemic pre-exam leak. No cancellation.',
    detailedDescription: 'The UP Board Class 12 exam on February 29, 2024 was involved in a controversy when a computer operator photographed the paper and posted it to the "All Principals Agra" WhatsApp group during the exam. Key accused included Vinay Choudhary and Rajendra Singh. However, the Board ruled it an isolated impersonation attempt, not a systemic pre-exam leak. No cancellation was ordered.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    stateGovernmentId: 'gov-up-bjp',
    chiefMinister: 'Yogi Adityanath',
    responsibleInstitutionIds: ['inst-upmsp'],
    investigatingAgencies: ['UP Police'],
    accusedPeople: [
      { name: 'Vinay Choudhary', role: 'Computer operator', legalStatus: 'arrested' },
      { name: 'Rajendra Singh', legalStatus: 'arrested' },
    ],
    governmentResponse: 'Board ruled it an isolated impersonation attempt. No cancellation ordered.',
    currentStatus: 'resolved',
    verificationStatus: 'disputed',
    sourceIds: ['src-014'],
  },

  // =========================================================================
  // 19. BPSC TRE 3.0 2024
  // =========================================================================
  {
    id: 'inc-019',
    slug: 'bpsc-tre-3-2024',
    examName: 'BPSC Teacher Recruitment Exam 3.0',
    examAbbreviation: 'BPSC TRE 3.0',
    examCategory: 'teaching_recruitment',
    conductingBodyId: 'inst-bpsc',
    examDate: '2024-03-15',
    year: 2024,
    states: ['bihar', 'jharkhand'],
    cities: ['Hazaribagh', 'Patna'],
    nationalOrStateLevel: 'state',
    registeredCandidates: 375000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'printing_press_leak',
    paperLeakConfirmed: true,
    examCancelled: true,
    reExamConducted: true,
    reExamDate: '2024-07-19',
    arrests: 266,
    incidentSummary: 'Paper intercepted before reaching the printing press via pen drive (no barcodes present). Sanjeev Mukhiya gang gathered candidates at safe houses to memorize answers overnight. EOU arrested 266 individuals.',
    detailedDescription: 'The BPSC TRE 3.0 targeting ~87,000 teacher vacancies suffered a sophisticated breach. The paper was intercepted before reaching the printing press — mastermind Vishal Chaurasia (a Bihar Secretariat employee previously arrested in an Odisha leak) acquired a soft copy via pen drive. Because the paper was pre-print, it lacked security barcodes. The Sanjeev Mukhiya gang gathered hundreds of candidates at "safe houses" in Hazaribagh and Patna, charging up to ₹10 lakh to have them memorize answers overnight. EOU raided safe houses on exam day. BPSC initially refused to cancel, demanding "concrete evidence," but following massive protests and EOU pressure, the exam was scrapped. EOU arrested 266 individuals. Re-exam successfully conducted July 19-22, 2024.',
    governmentAtCentreId: 'gov-nda2',
    primeMinister: 'Narendra Modi',
    educationMinister: 'Dharmendra Pradhan',
    stateGovernmentId: 'gov-bihar-nda',
    chiefMinister: 'Nitish Kumar',
    responsibleInstitutionIds: ['inst-bpsc'],
    investigatingAgencies: ['EOU (Bihar Police)'],
    accusedPeople: [
      { name: 'Vishal Chaurasia', role: 'Bihar Secretariat employee (previously arrested in Odisha leak)', legalStatus: 'arrested' },
      { name: 'Sanjeev Mukhiya', role: 'Bihar paper leak kingpin', legalStatus: 'arrested' },
    ],
    governmentResponse: 'BPSC initially refused to cancel. After massive protests and EOU pressure, exam was scrapped. Radical security overhauls implemented. Re-exam conducted July 19-22, 2024.',
    studentResponse: 'Massive aspirant protests demanding cancellation.',
    currentStatus: 'resolved',
    verificationStatus: 'verified',
    sourceIds: ['src-041', 'src-042'],
  },

  // =========================================================================
  // 20. NEET-UG 2024
  // =========================================================================
  {
    id: 'inc-020',
    slug: 'neet-ug-2024',
    examName: 'National Eligibility cum Entrance Test (Undergraduate)',
    examAbbreviation: 'NEET-UG',
    examCategory: 'medical_entrance',
    conductingBodyId: 'inst-nta',
    examDate: '2024-05-05',
    incidentDiscoveryDate: '2024-06-04',
    year: 2024,
    states: ['bihar', 'jharkhand', 'gujarat'],
    cities: ['Hazaribagh', 'Patna', 'Godhra'],
    nationalOrStateLevel: 'national',
    registeredCandidates: 2400000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'multiple_methods',
    paperLeakConfirmed: true,
    examCancelled: false,
    reExamConducted: true,
    incidentSummary: 'Multiple failures: paper leaked at Oasis School Hazaribagh, arbitrary grace marks to 1,563 candidates produced impossible scores (718, 719/720), and center-level manipulation in Godhra. Supreme Court declined nationwide cancellation but scrapped grace marks and ordered re-test for 1,563 candidates.',
    detailedDescription: 'On May 5, 2024, approximately 24 lakh students appeared for NEET-UG. When results were declared on June 4, an unprecedented 67 students scored a perfect 720/720, with a statistically impossible cluster of toppers from a single center in Haryana. The NTA had arbitrarily awarded "grace marks" to 1,563 candidates for alleged time loss, producing mathematically impossible scores. The physical paper was compromised at Oasis School, Hazaribagh — courier staff transmitted digital copies to the Sanjeev Mukhiya gang. Candidates memorized answers at safe houses overnight. In Godhra, Gujarat, a center superintendent instructed students to leave answers blank for post-exam correction in exchange for bribes. The Supreme Court (Vanshika Yadav v. Union of India) declined to cancel the nationwide exam, finding insufficient evidence of "systemic breach," but scrapped grace marks entirely and ordered a re-test for 1,563 affected candidates. A High-Level Committee chaired by former ISRO Chairman Dr. K. Radhakrishnan was mandated to overhaul NTA. Education Minister Dharmendra Pradhan publicly admitted to a "breach in the command chain."',
    governmentAtCentreId: 'gov-nda3',
    primeMinister: 'Narendra Modi',
    educationMinister: 'Dharmendra Pradhan',
    responsibleInstitutionIds: ['inst-nta'],
    investigatingAgencies: ['CBI', 'Bihar Police'],
    courtCases: [
      {
        caseName: 'Vanshika Yadav v. Union of India',
        court: 'Supreme Court of India',
        year: 2024,
        outcome: 'Declined nationwide cancellation; scrapped grace marks; ordered re-test for 1,563 candidates; mandated NTA overhaul committee',
        sourceIds: ['src-059'],
      },
    ],
    accusedPeople: [
      { name: 'Sanjeev Mukhiya', role: 'Bihar paper leak kingpin', legalStatus: 'arrested' },
      { name: 'Chintu', role: 'Operative', legalStatus: 'arrested' },
      { name: 'Pintu', role: 'Operative', legalStatus: 'arrested' },
    ],
    governmentResponse: 'Education Minister Dharmendra Pradhan publicly admitted to a "breach in the command chain" and took institutional responsibility. High-Level Committee under Dr. K. Radhakrishnan (former ISRO Chairman) mandated for comprehensive NTA overhaul.',
    studentResponse: 'Nationwide outrage. Multiple student organizations protested demanding full cancellation.',
    currentStatus: 'trial_ongoing',
    verificationStatus: 'verified',
    sourceIds: ['src-056', 'src-057', 'src-059', 'src-060', 'src-073'],
  },

  // =========================================================================
  // 21. UGC-NET 2024
  // =========================================================================
  {
    id: 'inc-021',
    slug: 'ugc-net-2024',
    examName: 'UGC-NET',
    examCategory: 'research_fellowship',
    conductingBodyId: 'inst-nta',
    examDate: '2024-06-18',
    year: 2024,
    states: ['all-india'],
    nationalOrStateLevel: 'national',
    registeredCandidates: 1100000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'whatsapp_telegram',
    paperLeakConfirmed: false,
    examCancelled: true,
    reExamConducted: true,
    incidentSummary: 'Doctored screenshots circulated on Telegram to mimic a darknet leak, triggering government panic. Exam cancelled June 19. Later proved to be a hoax. Re-held in CBT mode Aug-Sept 2024.',
    detailedDescription: 'The UGC-NET exam on June 18, 2024 was cancelled the very next day after doctored screenshots circulated on Telegram mimicking a darknet leak, triggering government panic. The incident was later investigated and found to involve an unidentified school student (minor). The leak was proved to be a hoax. The exam was re-held in CBT mode during August-September 2024.',
    governmentAtCentreId: 'gov-nda3',
    primeMinister: 'Narendra Modi',
    educationMinister: 'Dharmendra Pradhan',
    responsibleInstitutionIds: ['inst-nta'],
    investigatingAgencies: ['CBI'],
    accusedPeople: [
      { name: 'Unidentified school student (minor)', legalStatus: 'unknown' },
    ],
    governmentResponse: 'Government cancelled exam within 24 hours out of caution. Later determined to be a hoax.',
    currentStatus: 'resolved',
    verificationStatus: 'verified',
    sourceIds: ['src-010a', 'src-014'],
    sourcedClaims: [
      {
        claim: 'The UGC-NET leak was later proved to be a hoax involving doctored screenshots',
        sourceIds: ['src-010a'],
        verificationStatus: 'partially_verified',
        notes: 'Document claims hoax was proven. Requires independent confirmation of final investigation findings.',
      },
    ],
  },

  // =========================================================================
  // 22. CSIR-UGC-NET 2024
  // =========================================================================
  {
    id: 'inc-022',
    slug: 'csir-ugc-net-2024',
    examName: 'CSIR-UGC-NET',
    examCategory: 'research_fellowship',
    conductingBodyId: 'inst-nta',
    examDate: '2024-06-25',
    year: 2024,
    states: ['all-india'],
    nationalOrStateLevel: 'national',
    registeredCandidates: 250000,
    registeredCandidatesApproximate: true,
    incidentType: 'administrative_failure',
    leakMethod: 'unknown',
    paperLeakConfirmed: false,
    examCancelled: true,
    reExamConducted: true,
    reExamDate: '2024-07-25',
    incidentSummary: 'Postponed pre-emptively due to severe logistical vulnerabilities and nationwide panic over NTA integrity following NEET and UGC-NET controversies. Successfully re-conducted July 25-27, 2024.',
    detailedDescription: 'The CSIR-UGC-NET was postponed pre-emptively days before commencement due to severe logistical vulnerabilities and nationwide panic over NTA integrity following the NEET 2024 and UGC-NET controversies. It was successfully re-conducted on July 25-27, 2024.',
    governmentAtCentreId: 'gov-nda3',
    primeMinister: 'Narendra Modi',
    educationMinister: 'Dharmendra Pradhan',
    responsibleInstitutionIds: ['inst-nta'],
    investigatingAgencies: [],
    accusedPeople: [],
    governmentResponse: 'Pre-emptive postponement to restore confidence. Successfully re-conducted.',
    currentStatus: 'resolved',
    verificationStatus: 'partially_verified',
    sourceIds: ['src-014'],
  },

  // =========================================================================
  // 23. CLAT 2026
  // =========================================================================
  {
    id: 'inc-023',
    slug: 'clat-2026',
    examName: 'Common Law Admission Test',
    examAbbreviation: 'CLAT',
    examCategory: 'law_entrance',
    conductingBodyId: 'inst-nlu-consortium',
    examDate: '2025-12-07',
    year: 2026,
    states: ['all-india'],
    nationalOrStateLevel: 'national',
    registeredCandidates: 92000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'whatsapp_telegram',
    paperLeakConfirmed: null,
    examCancelled: false,
    reExamConducted: false,
    incidentSummary: 'Allegations of Telegram leaks 15 hours prior, with images showing question paper for sale. Supreme Court dismissed plea for probe due to delayed filing. Results remained valid.',
    detailedDescription: 'CLAT for admission to National Law Universities was held on December 7, 2025. Allegations emerged of Telegram leaks 15 hours before the exam, with images circulated showing the question paper for sale. Unidentified Telegram operators were allegedly responsible. However, the Supreme Court dismissed the plea for investigation due to delayed filing, and results remained valid.',
    governmentAtCentreId: 'gov-nda3',
    primeMinister: 'Narendra Modi',
    educationMinister: 'Dharmendra Pradhan',
    responsibleInstitutionIds: ['inst-nlu-consortium'],
    investigatingAgencies: [],
    courtCases: [
      {
        court: 'Supreme Court of India',
        year: 2026,
        outcome: 'Dismissed plea for probe due to delayed filing; results remained valid',
      },
    ],
    accusedPeople: [
      { name: 'Unidentified Telegram operators', legalStatus: 'unknown' },
    ],
    currentStatus: 'resolved',
    verificationStatus: 'disputed',
    sourceIds: ['src-010a'],
    sourcedClaims: [
      {
        claim: 'Question paper images were circulated on Telegram 15 hours before exam',
        sourceIds: ['src-010a'],
        verificationStatus: 'allegation',
        notes: 'Supreme Court dismissed plea without investigating the merits of the leak claim.',
      },
    ],
  },

  // =========================================================================
  // 24. NEET-UG 2026
  // =========================================================================
  {
    id: 'inc-024',
    slug: 'neet-ug-2026',
    examName: 'National Eligibility cum Entrance Test (Undergraduate)',
    examAbbreviation: 'NEET-UG',
    examCategory: 'medical_entrance',
    conductingBodyId: 'inst-nta',
    examDate: '2026-05-03',
    incidentDiscoveryDate: '2026-05-10',
    year: 2026,
    states: ['rajasthan', 'maharashtra'],
    cities: ['Sikar', 'Latur'],
    nationalOrStateLevel: 'national',
    registeredCandidates: 2275000,
    registeredCandidatesApproximate: true,
    incidentType: 'paper_leak',
    leakMethod: 'digital_guess_paper',
    paperLeakConfirmed: true,
    examCancelled: true,
    reExamConducted: true,
    reExamDate: '2026-06-21',
    incidentSummary: 'A 150-page "Guess Paper" containing ~410 questions circulated via shadow servers weeks before the exam. 140 questions exactly matched the official paper. CBI uncovered direct links between coaching mafia and NTA-appointed subject experts. NTA voluntarily cancelled the exam — a first. Re-exam scheduled for June 21, 2026.',
    detailedDescription: 'Despite the 2024 warnings and the Radhakrishnan committee\'s recommendations, NEET-UG 2026 on May 3 suffered a fatal, undeniable breach. Weeks before the exam, a 150-page PDF labeled as a "Guess Paper" containing ~410 questions circulated widely on Telegram and WhatsApp via shadow servers. Alarmingly, 140 of these questions exactly matched the official paper — a near-total compromise of physics, chemistry, and biology sections. The epicenter was traced to coaching hubs in Sikar, Rajasthan and Latur, Maharashtra. CBI investigation uncovered direct links between the coaching mafia and NTA-appointed subject experts. Shivraj Motegaonkar (owner of RCC Latur) possessed the chemistry paper by April 23. Through associations with NTA panellist P.V. Kulkarni, he fed exact questions to students, resulting in dozens scoring above 600. CBI also arrested Manisha Havaldar and Manisha Mandhare — a headmistress and biology professor appointed as NTA subject experts who subsequently leaked papers they vetted. The NTA voluntarily cancelled the exam on May 12 — a first. CJP organized the "Sansad Chalo" march on July 20, 2026, with 10,000 students clashing with police at Jantar Mantar. At least six student suicides were reportedly linked to the crisis. Re-exam scheduled for June 21, 2026.',
    governmentAtCentreId: 'gov-nda3',
    primeMinister: 'Narendra Modi',
    educationMinister: 'Dharmendra Pradhan',
    responsibleInstitutionIds: ['inst-nta'],
    investigatingAgencies: ['CBI'],
    accusedPeople: [
      { name: 'P.V. Kulkarni', role: 'NTA panellist', legalStatus: 'arrested' },
      { name: 'Shivraj Motegaonkar', role: 'Owner, Renukai Chemistry Classes (RCC), Latur', legalStatus: 'arrested' },
      { name: 'Manisha Havaldar', role: 'Headmistress, NTA-appointed subject expert', legalStatus: 'arrested' },
      { name: 'Manisha Mandhare', role: 'Biology professor, NTA-appointed subject expert', legalStatus: 'arrested' },
    ],
    accusedOrganizations: ['Renukai Chemistry Classes (RCC)'],
    governmentResponse: 'NTA voluntarily cancelled the exam on May 12 — a first. CBI granted full operational control over investigation. Re-exam scheduled for June 21, 2026.',
    studentResponse: 'Unprecedented outrage. CJP organized "Sansad Chalo" march on July 20, 2026, with 10,000 students at Jantar Mantar. At least six student suicides reportedly linked to the crisis.',
    currentStatus: 'investigation_ongoing',
    verificationStatus: 'partially_verified',
    sourceIds: ['src-061', 'src-064', 'src-065', 'src-067', 'src-069', 'src-071'],
    sourcedClaims: [
      {
        claim: 'At least six student suicides were directly linked to the NEET 2026 crisis',
        sourceIds: ['src-067'],
        verificationStatus: 'unverified',
        notes: 'Claim from document citing Wikipedia. Individual cases require independent verification before publishing.',
      },
      {
        claim: '10,000 students clashed with police at Jantar Mantar during Sansad Chalo march',
        sourceIds: ['src-067'],
        verificationStatus: 'unverified',
        notes: 'Crowd size estimate requires independent verification.',
      },
      {
        claim: '140 of approximately 410 questions in the "Guess Paper" exactly matched the official NEET paper',
        sourceIds: ['src-064', 'src-065'],
        verificationStatus: 'partially_verified',
        notes: 'Reported by multiple sources. Exact match count may vary by source.',
      },
    ],
  },
];

// =========================================================================
// HELPER FUNCTIONS
// =========================================================================

export function getIncidentBySlug(slug: string): Incident | undefined {
  return incidents.find(i => i.slug === slug);
}

export function getIncidentById(id: string): Incident | undefined {
  return incidents.find(i => i.id === id);
}

export function getIncidentsByState(stateSlug: string): Incident[] {
  return incidents.filter(i => i.states.includes(stateSlug));
}

export function getIncidentsByYear(year: number): Incident[] {
  return incidents.filter(i => i.year === year);
}

export function getIncidentsByInstitution(institutionId: string): Incident[] {
  return incidents.filter(i => i.conductingBodyId === institutionId);
}

export function getIncidentsByVerification(status: import('./types').VerificationStatus): Incident[] {
  return incidents.filter(i => i.verificationStatus === status);
}

export function getTotalAffectedCandidates(): number {
  return incidents.reduce((sum, i) => sum + (i.registeredCandidates || 0), 0);
}

export function getTotalArrestsCount(): number {
  return incidents.reduce((sum, i) => sum + (i.arrests || 0), 0);
}

export function getTotalConvictions(): number {
  return incidents.reduce((sum, i) => sum + (i.convictions || 0), 0);
}

export function getCancelledExamsCount(): number {
  return incidents.filter(i => i.examCancelled).length;
}

export function getReExamCount(): number {
  return incidents.filter(i => i.reExamConducted).length;
}

export function getUniqueYears(): number[] {
  return [...new Set(incidents.map(i => i.year))].sort();
}

export function getUniqueStates(): string[] {
  const allStates = incidents.flatMap(i => i.states);
  return [...new Set(allStates)].filter(s => s !== 'all-india').sort();
}

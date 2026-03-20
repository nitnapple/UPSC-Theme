import type { Question } from '../types.ts';

export const CATEGORY_ORDER = [
  'UPSC Theme | PYQ Archive',
  'UPSC Theme | Rights, DPSP & Duties',
  'UPSC Theme | Union Executive & Parliament',
  'UPSC Theme | Judiciary, Federalism & Emergency',
  'UPSC Theme | Local Government & Constitutional Bodies',
  'UPSC Theme | Amendments, Schedules & Advanced',
] as const;

export const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  'UPSC Theme | PYQ Archive': 'Constitution-only previous-year-linked question bank built from recurring polity themes across the uploaded UPSC prelims papers.',
  'UPSC Theme | Rights, DPSP & Duties': '100 practice questions on the Preamble, Union and Territory, citizenship, rights, DPSP, and fundamental duties.',
  'UPSC Theme | Union Executive & Parliament': '100 practice questions on the President, Vice-President, Council of Ministers, Parliament, and legislative procedure.',
  'UPSC Theme | Judiciary, Federalism & Emergency': '100 practice questions on the Supreme Court, High Courts, Governor, state legislature, Centre-State relations, and emergencies.',
  'UPSC Theme | Local Government & Constitutional Bodies': '100 practice questions on Panchayats, Municipalities, Finance Commission, Election Commission, CAG, PSCs, and commissions.',
  'UPSC Theme | Amendments, Schedules & Advanced': '100 practice questions on constitutional amendments, schedules, advanced articles, and high-yield revision zones.',
};

const PYQ_ARCHIVE_CATEGORY = CATEGORY_ORDER[0];
const RIGHTS_CATEGORY = CATEGORY_ORDER[1];
const UNION_CATEGORY = CATEGORY_ORDER[2];
const JUDICIARY_CATEGORY = CATEGORY_ORDER[3];
const LOCAL_CATEGORY = CATEGORY_ORDER[4];
const ADVANCED_CATEGORY = CATEGORY_ORDER[5];

type ArticleFact = {
  concept: string;
  article: string;
  part: string;
  category: string;
  theme: string;
  pyqLinked?: boolean;
  hint?: string;
  note?: string;
};

type OfficeFact = {
  office: string;
  article: string;
  category: string;
  theme: string;
  appointingAuthority: string;
  removal: string;
  qualification: string;
  term: string;
  pyqLinked?: boolean;
  note?: string;
};

type ScheduleFact = {
  schedule: string;
  category: string;
  theme: string;
  subject: string;
  pyqLinked?: boolean;
  note?: string;
};

type AmendmentFact = {
  amendment: string;
  category: string;
  theme: string;
  change: string;
  pyqLinked?: boolean;
  note?: string;
};

const articleFact = (
  concept: string,
  article: string,
  part: string,
  category: string,
  theme: string,
  pyqLinked = false,
  hint?: string,
  note?: string,
): ArticleFact => ({
  concept,
  article,
  part,
  category,
  theme,
  pyqLinked,
  hint,
  note,
});

const officeFact = (
  office: string,
  article: string,
  category: string,
  theme: string,
  appointingAuthority: string,
  removal: string,
  qualification: string,
  term: string,
  pyqLinked = false,
  note?: string,
): OfficeFact => ({
  office,
  article,
  category,
  theme,
  appointingAuthority,
  removal,
  qualification,
  term,
  pyqLinked,
  note,
});

const scheduleFact = (
  schedule: string,
  category: string,
  theme: string,
  subject: string,
  pyqLinked = false,
  note?: string,
): ScheduleFact => ({
  schedule,
  category,
  theme,
  subject,
  pyqLinked,
  note,
});

const amendmentFact = (
  amendment: string,
  category: string,
  theme: string,
  change: string,
  pyqLinked = false,
  note?: string,
): AmendmentFact => ({
  amendment,
  category,
  theme,
  change,
  pyqLinked,
  note,
});

const articleFacts: ArticleFact[] = [
  articleFact('India as a Union of States', '1', 'Part I', RIGHTS_CATEGORY, 'Union and Territory', true),
  articleFact('admission or establishment of new States', '2', 'Part I', RIGHTS_CATEGORY, 'Union and Territory', true),
  articleFact('formation of new States and alteration of areas, boundaries or names of existing States', '3', 'Part I', RIGHTS_CATEGORY, 'Union and Territory', true),
  articleFact('citizenship at the commencement of the Constitution', '5', 'Part II', RIGHTS_CATEGORY, 'Citizenship', true),
  articleFact('definition of the State for Part III', '12', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('equality before law and equal protection of laws', '14', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('prohibition of discrimination on specified grounds', '15', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('equality of opportunity in matters of public employment', '16', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('abolition of untouchability', '17', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('abolition of titles', '18', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('the six freedoms under the Right to Freedom', '19', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('protection in respect of conviction for offences', '20', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('protection of life and personal liberty', '21', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('right to education', '21A', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('protection against arrest and detention in certain cases', '22', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('prohibition of traffic in human beings and forced labour', '23', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('prohibition of employment of children in hazardous work', '24', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('freedom of conscience and free profession, practice and propagation of religion', '25', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('freedom to manage religious affairs', '26', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('freedom as to attendance at religious instruction in certain educational institutions', '28', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('protection of interests of minorities in language, script and culture', '29', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('right of minorities to establish and administer educational institutions', '30', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('constitutional remedies through writs', '32', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', true),
  articleFact('power of Parliament to modify rights for armed forces and analogous forces', '33', 'Part III', RIGHTS_CATEGORY, 'Fundamental Rights', false),
  articleFact('application and non-enforceability of Directive Principles', '37', 'Part IV', RIGHTS_CATEGORY, 'Directive Principles of State Policy', true),
  articleFact('equal justice and free legal aid', '39A', 'Part IV', RIGHTS_CATEGORY, 'Directive Principles of State Policy', true),
  articleFact('organisation of village panchayats', '40', 'Part IV', RIGHTS_CATEGORY, 'Directive Principles of State Policy', true),
  articleFact('promotion of educational and economic interests of weaker sections, especially SCs and STs', '46', 'Part IV', RIGHTS_CATEGORY, 'Directive Principles of State Policy', true),
  articleFact('protection and improvement of the environment', '48A', 'Part IV', RIGHTS_CATEGORY, 'Directive Principles of State Policy', true),
  articleFact('separation of judiciary from executive in public services of the State', '50', 'Part IV', RIGHTS_CATEGORY, 'Directive Principles of State Policy', true),
  articleFact('Fundamental Duties', '51A', 'Part IVA', RIGHTS_CATEGORY, 'Fundamental Duties', true),
  articleFact('promotion of co-operative societies', '43B', 'Part IV', ADVANCED_CATEGORY, 'Directive Principles of State Policy', false),
  articleFact('President of India', '52', 'Part V', UNION_CATEGORY, 'Union Executive', true),
  articleFact('executive power of the Union', '53', 'Part V', UNION_CATEGORY, 'Union Executive', true),
  articleFact('election of the President', '54', 'Part V', UNION_CATEGORY, 'Union Executive', true),
  articleFact('manner of election of the President', '55', 'Part V', UNION_CATEGORY, 'Union Executive', true),
  articleFact('term of office of the President', '56', 'Part V', UNION_CATEGORY, 'Union Executive', true),
  articleFact('qualifications for election as President', '58', 'Part V', UNION_CATEGORY, 'Union Executive', true),
  articleFact('impeachment of the President', '61', 'Part V', UNION_CATEGORY, 'Union Executive', true),
  articleFact('Vice-President of India', '63', 'Part V', UNION_CATEGORY, 'Union Executive', true),
  articleFact('election of the Vice-President', '66', 'Part V', UNION_CATEGORY, 'Union Executive', true),
  articleFact('power of the President to grant pardons, reprieves, respites and remissions', '72', 'Part V', UNION_CATEGORY, 'Union Executive', true),
  articleFact('Council of Ministers to aid and advise the President', '74', 'Part V', UNION_CATEGORY, 'Union Executive', true),
  articleFact('other provisions as to Ministers', '75', 'Part V', UNION_CATEGORY, 'Union Executive', true),
  articleFact('Attorney-General for India', '76', 'Part V', UNION_CATEGORY, 'Union Executive', true),
  articleFact('conduct of business of the Government of India', '77', 'Part V', UNION_CATEGORY, 'Union Executive', false),
  articleFact('duties of Prime Minister towards the President', '78', 'Part V', UNION_CATEGORY, 'Union Executive', false),
  articleFact('constitution of Parliament', '79', 'Part V', UNION_CATEGORY, 'Parliament', true),
  articleFact('composition of the Council of States', '80', 'Part V', UNION_CATEGORY, 'Parliament', true),
  articleFact('composition of the House of the People', '81', 'Part V', UNION_CATEGORY, 'Parliament', true),
  articleFact('duration of Houses of Parliament', '83', 'Part V', UNION_CATEGORY, 'Parliament', true),
  articleFact('sessions, prorogation and dissolution of Parliament', '85', 'Part V', UNION_CATEGORY, 'Parliament', true),
  articleFact('joint sitting of both Houses of Parliament', '108', 'Part V', UNION_CATEGORY, 'Parliament', true),
  articleFact('special procedure in respect of Money Bills', '109', 'Part V', UNION_CATEGORY, 'Parliament', true),
  articleFact('definition of a Money Bill', '110', 'Part V', UNION_CATEGORY, 'Parliament', true),
  articleFact('assent to Bills', '111', 'Part V', UNION_CATEGORY, 'Parliament', true),
  articleFact('annual financial statement', '112', 'Part V', UNION_CATEGORY, 'Parliament', true),
  articleFact('vote on account, vote of credit and exceptional grants', '116', 'Part V', UNION_CATEGORY, 'Parliament', false),
  articleFact('ordinance-making power of the President', '123', 'Part V', UNION_CATEGORY, 'Union Executive', true),
  articleFact('establishment and constitution of the Supreme Court', '124', 'Part V', JUDICIARY_CATEGORY, 'Judiciary', true),
  articleFact('Supreme Court as a court of record', '129', 'Part V', JUDICIARY_CATEGORY, 'Judiciary', true),
  articleFact('original jurisdiction of the Supreme Court', '131', 'Part V', JUDICIARY_CATEGORY, 'Judiciary', true),
  articleFact('special leave to appeal by the Supreme Court', '136', 'Part V', JUDICIARY_CATEGORY, 'Judiciary', true),
  articleFact('review of judgments or orders by the Supreme Court', '137', 'Part V', JUDICIARY_CATEGORY, 'Judiciary', false),
  articleFact('binding nature of the law declared by the Supreme Court', '141', 'Part V', JUDICIARY_CATEGORY, 'Judiciary', true),
  articleFact('advisory jurisdiction of the Supreme Court', '143', 'Part V', JUDICIARY_CATEGORY, 'Judiciary', false),
  articleFact('Governor of a State', '153', 'Part VI', JUDICIARY_CATEGORY, 'State Executive', true),
  articleFact('executive power of the State', '154', 'Part VI', JUDICIARY_CATEGORY, 'State Executive', false),
  articleFact('appointment of Governor', '155', 'Part VI', JUDICIARY_CATEGORY, 'State Executive', true),
  articleFact('term of office of Governor', '156', 'Part VI', JUDICIARY_CATEGORY, 'State Executive', true),
  articleFact('pardoning power of the Governor', '161', 'Part VI', JUDICIARY_CATEGORY, 'State Executive', true),
  articleFact('Council of Ministers to aid and advise the Governor', '163', 'Part VI', JUDICIARY_CATEGORY, 'State Executive', true),
  articleFact('other provisions as to Ministers in the State', '164', 'Part VI', JUDICIARY_CATEGORY, 'State Executive', true),
  articleFact('constitution of State Legislature', '168', 'Part VI', JUDICIARY_CATEGORY, 'State Legislature', true),
  articleFact('abolition or creation of Legislative Councils in States', '169', 'Part VI', JUDICIARY_CATEGORY, 'State Legislature', true),
  articleFact('composition of the Legislative Councils', '171', 'Part VI', JUDICIARY_CATEGORY, 'State Legislature', true),
  articleFact('sessions, prorogation and dissolution of State Legislature', '174', 'Part VI', JUDICIARY_CATEGORY, 'State Legislature', false),
  articleFact('assent to Bills by the Governor', '200', 'Part VI', JUDICIARY_CATEGORY, 'State Legislature', true),
  articleFact('ordinance-making power of the Governor', '213', 'Part VI', JUDICIARY_CATEGORY, 'State Executive', true),
  articleFact('High Courts for States', '214', 'Part VI', JUDICIARY_CATEGORY, 'Judiciary', false),
  articleFact('writ jurisdiction of the High Courts', '226', 'Part VI', JUDICIARY_CATEGORY, 'Judiciary', true),
  articleFact('administration of Scheduled Areas and Tribal Areas', '244', 'Part X', ADVANCED_CATEGORY, 'Special Areas', true),
  articleFact('inter-State river water disputes', '262', 'Part XI', JUDICIARY_CATEGORY, 'Federalism', true),
  articleFact('Inter-State Council', '263', 'Part XI', JUDICIARY_CATEGORY, 'Federalism', true),
  articleFact('administration of Union Territories', '239', 'Part VIII', ADVANCED_CATEGORY, 'Union Territories', false),
  articleFact('special provisions with respect to Delhi', '239AA', 'Part VIII', ADVANCED_CATEGORY, 'Union Territories', true),
  articleFact('Constitution of Panchayats', '243B', 'Part IX', LOCAL_CATEGORY, 'Panchayats', true),
  articleFact('composition of Panchayats', '243C', 'Part IX', LOCAL_CATEGORY, 'Panchayats', false),
  articleFact('reservation of seats in Panchayats', '243D', 'Part IX', LOCAL_CATEGORY, 'Panchayats', true),
  articleFact('duration of Panchayats', '243E', 'Part IX', LOCAL_CATEGORY, 'Panchayats', false),
  articleFact('powers, authority and responsibilities of Panchayats', '243G', 'Part IX', LOCAL_CATEGORY, 'Panchayats', true),
  articleFact('constitution of Finance Commission to review Panchayat finances', '243I', 'Part IX', LOCAL_CATEGORY, 'Panchayats', false),
  articleFact('State Election Commission for Panchayat elections', '243K', 'Part IX', LOCAL_CATEGORY, 'Panchayats', true),
  articleFact('Constitution of Municipalities', '243Q', 'Part IXA', LOCAL_CATEGORY, 'Municipalities', true),
  articleFact('composition of Municipalities', '243R', 'Part IXA', LOCAL_CATEGORY, 'Municipalities', false),
  articleFact('reservation of seats in Municipalities', '243T', 'Part IXA', LOCAL_CATEGORY, 'Municipalities', true),
  articleFact('duration of Municipalities', '243U', 'Part IXA', LOCAL_CATEGORY, 'Municipalities', false),
  articleFact('powers, authority and responsibilities of Municipalities', '243W', 'Part IXA', LOCAL_CATEGORY, 'Municipalities', true),
  articleFact('elections to the Municipalities', '243ZA', 'Part IXA', LOCAL_CATEGORY, 'Municipalities', false),
  articleFact('District Planning Committee', '243ZD', 'Part IXA', LOCAL_CATEGORY, 'Planning Bodies', true),
  articleFact('Metropolitan Planning Committee', '243ZE', 'Part IXA', LOCAL_CATEGORY, 'Planning Bodies', true),
  articleFact('Comptroller and Auditor-General of India', '148', 'Part V', LOCAL_CATEGORY, 'Constitutional Bodies', true),
  articleFact('Finance Commission', '280', 'Part XII', LOCAL_CATEGORY, 'Constitutional Bodies', true),
  articleFact('Public Service Commissions', '315', 'Part XIV', LOCAL_CATEGORY, 'Constitutional Bodies', true),
  articleFact('functions of Public Service Commissions', '320', 'Part XIV', LOCAL_CATEGORY, 'Constitutional Bodies', false),
  articleFact('superintendence, direction and control of elections by the Election Commission', '324', 'Part XV', LOCAL_CATEGORY, 'Constitutional Bodies', true),
  articleFact('claims of SCs and STs to services and posts', '335', 'Part XVI', ADVANCED_CATEGORY, 'Protective Discrimination', false),
  articleFact('National Commission for Scheduled Castes', '338', 'Part XVI', LOCAL_CATEGORY, 'Constitutional Bodies', true),
  articleFact('National Commission for Scheduled Tribes', '338A', 'Part XVI', LOCAL_CATEGORY, 'Constitutional Bodies', true),
  articleFact('National Commission for Backward Classes', '338B', 'Part XVI', LOCAL_CATEGORY, 'Constitutional Bodies', true),
  articleFact('official language of the Union', '343', 'Part XVII', ADVANCED_CATEGORY, 'Official Language', true),
  articleFact('language for communication between one State and another or between a State and the Union', '346', 'Part XVII', ADVANCED_CATEGORY, 'Official Language', false),
  articleFact('language to be used in the Supreme Court and High Courts', '348', 'Part XVII', ADVANCED_CATEGORY, 'Official Language', false),
  articleFact('National Emergency', '352', 'Part XVIII', JUDICIARY_CATEGORY, 'Emergency Provisions', true, undefined, 'The ground is war, external aggression or armed rebellion after the 44th Amendment.'),
  articleFact('failure of constitutional machinery in States', '356', 'Part XVIII', JUDICIARY_CATEGORY, 'Emergency Provisions', true),
  articleFact('Financial Emergency', '360', 'Part XVIII', JUDICIARY_CATEGORY, 'Emergency Provisions', true),
  articleFact('continuance in force of existing laws and their adaptation', '372', 'Part XXI', ADVANCED_CATEGORY, 'Transitional Provisions', false),
  articleFact('special provision with respect to Nagaland', '371A', 'Part XXI', ADVANCED_CATEGORY, 'Special State Provisions', true),
  articleFact('special provision with respect to Mizoram', '371G', 'Part XXI', ADVANCED_CATEGORY, 'Special State Provisions', false),
  articleFact('amendment of the Constitution', '368', 'Part XX', ADVANCED_CATEGORY, 'Constitutional Amendment', true),
  articleFact('right to property as a constitutional legal right', '300A', 'Part XII', ADVANCED_CATEGORY, 'Property and Legal Rights', true),
  articleFact('All India Services', '312', 'Part XIV', ADVANCED_CATEGORY, 'Services under the Union and the States', true),
];

const officeFacts: OfficeFact[] = [
  officeFact('President of India', '54/56/61', UNION_CATEGORY, 'Union Executive', 'elected by an electoral college of elected MPs and elected MLAs of States and certain Union Territories', 'impeached by Parliament for violation of the Constitution', 'must be a citizen of India, 35 years of age and qualified for Lok Sabha membership', 'five years', true),
  officeFact('Vice-President of India', '66/67', UNION_CATEGORY, 'Union Executive', 'elected by members of both Houses of Parliament', 'removed by a resolution of the Council of States agreed to by the House of the People', 'must be a citizen of India, 35 years of age and qualified for Rajya Sabha membership', 'five years', true),
  officeFact('Attorney-General for India', '76', UNION_CATEGORY, 'Union Executive', 'appointed by the President', 'holds office during the pleasure of the President', 'must be qualified to be appointed a judge of the Supreme Court', 'not fixed in the Constitution', true),
  officeFact('Governor', '155/156/161', JUDICIARY_CATEGORY, 'State Executive', 'appointed by the President', 'holds office during the pleasure of the President', 'must be a citizen of India and 35 years of age', 'five years subject to pleasure', true),
  officeFact('Advocate-General for the State', '165', JUDICIARY_CATEGORY, 'State Executive', 'appointed by the Governor', 'holds office during the pleasure of the Governor', 'must be qualified to be appointed a judge of a High Court', 'not fixed in the Constitution', false),
  officeFact('Comptroller and Auditor-General of India', '148', LOCAL_CATEGORY, 'Constitutional Bodies', 'appointed by the President', 'removed in the same manner and on the same grounds as a judge of the Supreme Court', 'must satisfy the constitutional appointment process laid down by the Union', 'six years or until 65 years of age, whichever is earlier', true),
  officeFact('Finance Commission', '280', LOCAL_CATEGORY, 'Constitutional Bodies', 'constituted by the President', 'reconstituted periodically under constitutional requirement', 'Chairperson and members must have expertise specified by Parliament', 'every five years or earlier', true),
  officeFact('Union Public Service Commission Chairperson or Member', '316', LOCAL_CATEGORY, 'Constitutional Bodies', 'appointed by the President', 'removed by the President subject to constitutional safeguards', 'must satisfy eligibility as determined by constitutional and statutory norms', 'six years or until 65 years of age, whichever is earlier', true),
  officeFact('Election Commission of India', '324', LOCAL_CATEGORY, 'Constitutional Bodies', 'appointed by the President', 'Chief Election Commissioner is removed like a Supreme Court judge; other Election Commissioners on the recommendation of the Chief Election Commissioner', 'must satisfy the constitutional appointment process', 'as determined by the President subject to law', true),
  officeFact('State Election Commissioner', '243K/243ZA', LOCAL_CATEGORY, 'Constitutional Bodies', 'appointed by the Governor', 'removed in the like manner and on the like grounds as a judge of a High Court', 'must satisfy the eligibility prescribed by State law', 'as prescribed by the Governor subject to State law', true),
];

const scheduleFacts: ScheduleFact[] = [
  scheduleFact('First Schedule', ADVANCED_CATEGORY, 'Schedules', 'names of States and Union Territories and their territorial extent', true),
  scheduleFact('Second Schedule', ADVANCED_CATEGORY, 'Schedules', 'emoluments, allowances and privileges of constitutional functionaries', false),
  scheduleFact('Third Schedule', ADVANCED_CATEGORY, 'Schedules', 'forms of oaths and affirmations', false),
  scheduleFact('Fourth Schedule', ADVANCED_CATEGORY, 'Schedules', 'allocation of seats in the Council of States', true),
  scheduleFact('Fifth Schedule', ADVANCED_CATEGORY, 'Schedules', 'administration and control of Scheduled Areas and Scheduled Tribes', true),
  scheduleFact('Sixth Schedule', ADVANCED_CATEGORY, 'Schedules', 'administration of tribal areas in Assam, Meghalaya, Tripura and Mizoram', true),
  scheduleFact('Seventh Schedule', ADVANCED_CATEGORY, 'Schedules', 'Union List, State List and Concurrent List', true),
  scheduleFact('Eighth Schedule', ADVANCED_CATEGORY, 'Schedules', 'languages recognized by the Constitution', true),
  scheduleFact('Ninth Schedule', ADVANCED_CATEGORY, 'Schedules', 'laws protected from challenge on certain grounds, originally land reform laws', true),
  scheduleFact('Tenth Schedule', ADVANCED_CATEGORY, 'Schedules', 'disqualification on ground of defection', true),
  scheduleFact('Eleventh Schedule', ADVANCED_CATEGORY, 'Schedules', 'subjects assigned to Panchayats', true),
  scheduleFact('Twelfth Schedule', ADVANCED_CATEGORY, 'Schedules', 'subjects assigned to Municipalities', true),
];

const amendmentFacts: AmendmentFact[] = [
  amendmentFact('42nd Constitutional Amendment Act', ADVANCED_CATEGORY, 'Amendments', 'added Fundamental Duties and inserted the words Socialist, Secular and Integrity into the Preamble', true),
  amendmentFact('44th Constitutional Amendment Act', ADVANCED_CATEGORY, 'Amendments', 'replaced internal disturbance with armed rebellion in Article 352 and made the Right to Property a legal right under Article 300A', true),
  amendmentFact('52nd Constitutional Amendment Act', ADVANCED_CATEGORY, 'Amendments', 'added the Tenth Schedule on anti-defection', true),
  amendmentFact('61st Constitutional Amendment Act', ADVANCED_CATEGORY, 'Amendments', 'reduced the voting age from 21 years to 18 years', true),
  amendmentFact('69th Constitutional Amendment Act', ADVANCED_CATEGORY, 'Amendments', 'inserted Article 239AA and gave Delhi a Legislative Assembly and Council of Ministers', true),
  amendmentFact('73rd Constitutional Amendment Act', ADVANCED_CATEGORY, 'Amendments', 'constitutionalized Panchayats through Part IX and the Eleventh Schedule', true),
  amendmentFact('74th Constitutional Amendment Act', ADVANCED_CATEGORY, 'Amendments', 'constitutionalized Municipalities through Part IXA and the Twelfth Schedule', true),
  amendmentFact('86th Constitutional Amendment Act', ADVANCED_CATEGORY, 'Amendments', 'inserted Article 21A and modified Articles 45 and 51A concerning education', true),
  amendmentFact('91st Constitutional Amendment Act', ADVANCED_CATEGORY, 'Amendments', 'limited the size of the Council of Ministers and strengthened anti-defection provisions', true),
  amendmentFact('97th Constitutional Amendment Act', ADVANCED_CATEGORY, 'Amendments', 'promoted co-operative societies through Article 43B and Part IXB', false),
  amendmentFact('101st Constitutional Amendment Act', ADVANCED_CATEGORY, 'Amendments', 'introduced the Goods and Services Tax framework', true),
  amendmentFact('102nd Constitutional Amendment Act', ADVANCED_CATEGORY, 'Amendments', 'gave constitutional status to the National Commission for Backward Classes', true),
  amendmentFact('103rd Constitutional Amendment Act', ADVANCED_CATEGORY, 'Amendments', 'provided 10% reservation for Economically Weaker Sections', true),
  amendmentFact('104th Constitutional Amendment Act', ADVANCED_CATEGORY, 'Amendments', 'extended reservation for SCs and STs in legislatures and ended the Anglo-Indian nomination provision', true),
  amendmentFact('105th Constitutional Amendment Act', ADVANCED_CATEGORY, 'Amendments', 'restored the power of States to identify socially and educationally backward classes for their own purposes', true),
];

const unique = <T,>(items: T[]) => Array.from(new Set(items));

const cyclePick = <T,>(items: T[], start: number, count: number, matcher?: (item: T) => boolean) => {
  const pool = matcher ? items.filter(matcher) : items;
  const result: T[] = [];

  if (pool.length === 0) {
    return result;
  }

  let offset = 0;
  while (result.length < count && offset < pool.length * 2) {
    const value = pool[(start + offset) % pool.length];
    if (!result.includes(value)) {
      result.push(value);
    }
    offset += 1;
  }

  return result;
};

let nextQuestionId = 1;

const createQuestion = (question: Omit<Question, 'id'>): Question => ({
  id: nextQuestionId++,
  ...question,
});

const pyqText = (isPyqLinked?: boolean) =>
  isPyqLinked
    ? 'This is marked in the bank as a previous-year-linked constitution theme from the uploaded UPSC prelims papers.'
    : 'This question belongs to the constitution-only UPSC Theme practice bank.';

const sourceLabel = (isArchive: boolean, isPyqLinked?: boolean) => {
  if (isArchive) {
    return 'PYQ-linked Constitution Theme';
  }

  return isPyqLinked ? 'Practice | PYQ-linked theme' : 'Practice | Constitution theme';
};

const articleExplanation = (fact: ArticleFact) =>
  `Article ${fact.article} in ${fact.part} deals with ${fact.concept}.${fact.note ? ` ${fact.note}` : ''} ${pyqText(fact.pyqLinked)}`;

const articleHint = (fact: ArticleFact) =>
  fact.hint || `Link ${fact.concept.toLowerCase()} with ${fact.theme.toLowerCase()}.`;

const officeExplanation = (fact: OfficeFact) =>
  `${fact.office} is governed by Article ${fact.article}. It is ${fact.appointingAuthority}, ${fact.removal}, and the office-holder ${fact.qualification}. The tenure is ${fact.term}.${fact.note ? ` ${fact.note}` : ''} ${pyqText(fact.pyqLinked)}`;

const scheduleExplanation = (fact: ScheduleFact) =>
  `${fact.schedule} deals with ${fact.subject}.${fact.note ? ` ${fact.note}` : ''} ${pyqText(fact.pyqLinked)}`;

const amendmentExplanation = (fact: AmendmentFact) =>
  `${fact.amendment} ${fact.change}.${fact.note ? ` ${fact.note}` : ''} ${pyqText(fact.pyqLinked)}`;

const articleNumberPool = articleFacts.map(fact => `Article ${fact.article}`);
const articlePartPool = unique(articleFacts.map(fact => fact.part));

const buildPyqArchive = () =>
  articleFacts
    .filter(fact => fact.pyqLinked)
    .slice(0, 60)
    .map((fact, index) => {
      const options = [
        `Article ${fact.article}`,
        ...cyclePick(articleNumberPool, index + 1, 3, candidate => candidate !== `Article ${fact.article}`),
      ];

      return createQuestion({
        category: PYQ_ARCHIVE_CATEGORY,
        theme: fact.theme,
        sourceLabel: sourceLabel(true, fact.pyqLinked),
        difficulty: 'UPSC Standard',
        isPyqLinked: true,
        question: `Which Article of the Constitution deals with ${fact.concept}?`,
        options,
        correctAnswer: `Article ${fact.article}`,
        explanation: articleExplanation(fact),
        hint: articleHint(fact),
      });
    });

const buildArticlePractice = () =>
  articleFacts.flatMap((fact, index) => {
    const sameCategoryConcepts = articleFacts
      .filter(candidate => candidate.category === fact.category)
      .map(candidate => candidate.concept);
    const otherConcepts = cyclePick(sameCategoryConcepts, index + 1, 3, candidate => candidate !== fact.concept);
    const otherParts = cyclePick(articlePartPool, index + 2, 3, candidate => candidate !== fact.part);
    const mismatchedFacts = cyclePick(
      articleFacts.filter(candidate => candidate.category === fact.category),
      index + 1,
      3,
      candidate => candidate.article !== fact.article,
    );

    return [
      createQuestion({
        category: fact.category,
        theme: fact.theme,
        sourceLabel: sourceLabel(false, fact.pyqLinked),
        difficulty: 'Foundation',
        isPyqLinked: fact.pyqLinked,
        question: `Which Article of the Constitution deals with ${fact.concept}?`,
        options: [
          `Article ${fact.article}`,
          ...cyclePick(articleNumberPool, index + 3, 3, candidate => candidate !== `Article ${fact.article}`),
        ],
        correctAnswer: `Article ${fact.article}`,
        explanation: articleExplanation(fact),
        hint: articleHint(fact),
      }),
      createQuestion({
        category: fact.category,
        theme: fact.theme,
        sourceLabel: sourceLabel(false, fact.pyqLinked),
        difficulty: 'UPSC Standard',
        isPyqLinked: fact.pyqLinked,
        question: `Article ${fact.article} is primarily associated with which of the following?`,
        options: [fact.concept, ...otherConcepts],
        correctAnswer: fact.concept,
        explanation: articleExplanation(fact),
        hint: articleHint(fact),
      }),
      createQuestion({
        category: fact.category,
        theme: fact.theme,
        sourceLabel: sourceLabel(false, fact.pyqLinked),
        difficulty: 'Foundation',
        isPyqLinked: fact.pyqLinked,
        question: `${fact.concept} is located in which Part of the Constitution?`,
        options: [fact.part, ...otherParts],
        correctAnswer: fact.part,
        explanation: articleExplanation(fact),
        hint: `Focus on the Part in which Article ${fact.article} is placed.`,
      }),
      createQuestion({
        category: fact.category,
        theme: fact.theme,
        sourceLabel: sourceLabel(false, fact.pyqLinked),
        difficulty: 'Advanced',
        isPyqLinked: fact.pyqLinked,
        question: 'Which one of the following pairs is correctly matched?',
        options: [
          `Article ${fact.article} - ${fact.concept}`,
          ...mismatchedFacts.map(candidate => `Article ${fact.article} - ${candidate.concept}`),
        ],
        correctAnswer: `Article ${fact.article} - ${fact.concept}`,
        explanation: articleExplanation(fact),
        hint: `Check which concept actually belongs to Article ${fact.article}.`,
      }),
    ];
  });

const buildOfficePractice = () =>
  officeFacts.flatMap((fact, index) => {
    const appointingPool = unique(officeFacts.map(item => item.appointingAuthority));

    return [
      createQuestion({
        category: fact.category,
        theme: fact.theme,
        sourceLabel: sourceLabel(false, fact.pyqLinked),
        difficulty: 'UPSC Standard',
        isPyqLinked: fact.pyqLinked,
        question: `How is the ${fact.office} appointed?`,
        options: [
          fact.appointingAuthority,
          ...cyclePick(appointingPool, index + 1, 3, candidate => candidate !== fact.appointingAuthority),
        ],
        correctAnswer: fact.appointingAuthority,
        explanation: officeExplanation(fact),
        hint: `Focus on the constitutional appointing authority for the ${fact.office}.`,
      }),
      createQuestion({
        category: fact.category,
        theme: fact.theme,
        sourceLabel: sourceLabel(false, fact.pyqLinked),
        difficulty: 'Advanced',
        isPyqLinked: fact.pyqLinked,
        question: `Which statement correctly describes the removal or tenure of the ${fact.office}?`,
        options: [
          `${fact.office}: ${fact.removal}; tenure: ${fact.term}.`,
          ...cyclePick(officeFacts, index + 1, 3, candidate => candidate.office !== fact.office).map(
            candidate => `${fact.office}: ${candidate.removal}; tenure: ${candidate.term}.`,
          ),
        ],
        correctAnswer: `${fact.office}: ${fact.removal}; tenure: ${fact.term}.`,
        explanation: officeExplanation(fact),
        hint: `Look for the constitutionally correct removal safeguard and tenure rule.`,
      }),
      createQuestion({
        category: fact.category,
        theme: fact.theme,
        sourceLabel: sourceLabel(false, fact.pyqLinked),
        difficulty: 'UPSC Standard',
        isPyqLinked: fact.pyqLinked,
        question: `Which of the following correctly matches a constitutional office with its governing Article and qualification pattern?`,
        options: [
          `${fact.office} - Article ${fact.article} - ${fact.qualification}`,
          ...cyclePick(officeFacts, index + 2, 3, candidate => candidate.office !== fact.office).map(
            candidate => `${fact.office} - Article ${candidate.article} - ${candidate.qualification}`,
          ),
        ],
        correctAnswer: `${fact.office} - Article ${fact.article} - ${fact.qualification}`,
        explanation: officeExplanation(fact),
        hint: `Check both the article number and the constitutional qualification line.`,
      }),
    ];
  });

const buildSchedulePractice = () =>
  scheduleFacts.flatMap((fact, index) => {
    const schedulePool = scheduleFacts.map(item => item.schedule);

    return [
      createQuestion({
        category: fact.category,
        theme: fact.theme,
        sourceLabel: sourceLabel(false, fact.pyqLinked),
        difficulty: 'UPSC Standard',
        isPyqLinked: fact.pyqLinked,
        question: `Which Schedule of the Constitution deals with ${fact.subject}?`,
        options: [fact.schedule, ...cyclePick(schedulePool, index + 1, 3, candidate => candidate !== fact.schedule)],
        correctAnswer: fact.schedule,
        explanation: scheduleExplanation(fact),
        hint: `Identify the Schedule traditionally linked with this constitutional subject.`,
      }),
      createQuestion({
        category: fact.category,
        theme: fact.theme,
        sourceLabel: sourceLabel(false, fact.pyqLinked),
        difficulty: 'Advanced',
        isPyqLinked: fact.pyqLinked,
        question: 'Which one of the following Schedule-subject pairs is correctly matched?',
        options: [
          `${fact.schedule} - ${fact.subject}`,
          ...cyclePick(scheduleFacts, index + 2, 3, candidate => candidate.schedule !== fact.schedule).map(
            candidate => `${fact.schedule} - ${candidate.subject}`,
          ),
        ],
        correctAnswer: `${fact.schedule} - ${fact.subject}`,
        explanation: scheduleExplanation(fact),
        hint: `Only one subject actually belongs to ${fact.schedule}.`,
      }),
    ];
  });

const buildAmendmentPractice = () =>
  amendmentFacts.flatMap((fact, index) => {
    const amendmentPool = amendmentFacts.map(item => item.amendment);

    return [
      createQuestion({
        category: fact.category,
        theme: fact.theme,
        sourceLabel: sourceLabel(false, fact.pyqLinked),
        difficulty: 'UPSC Standard',
        isPyqLinked: fact.pyqLinked,
        question: `Which Constitutional Amendment Act ${fact.change}?`,
        options: [
          fact.amendment,
          ...cyclePick(amendmentPool, index + 1, 3, candidate => candidate !== fact.amendment),
        ],
        correctAnswer: fact.amendment,
        explanation: amendmentExplanation(fact),
        hint: `Identify the amendment most closely associated with this constitutional change.`,
      }),
      createQuestion({
        category: fact.category,
        theme: fact.theme,
        sourceLabel: sourceLabel(false, fact.pyqLinked),
        difficulty: 'Advanced',
        isPyqLinked: fact.pyqLinked,
        question: 'Which one of the following amendment-change pairs is correctly matched?',
        options: [
          `${fact.amendment} - ${fact.change}`,
          ...cyclePick(amendmentFacts, index + 2, 3, candidate => candidate.amendment !== fact.amendment).map(
            candidate => `${fact.amendment} - ${candidate.change}`,
          ),
        ],
        correctAnswer: `${fact.amendment} - ${fact.change}`,
        explanation: amendmentExplanation(fact),
        hint: `Only one reform listed here was actually introduced by ${fact.amendment}.`,
      }),
    ];
  });

const rawPracticeQuestions = [
  ...buildArticlePractice(),
  ...buildOfficePractice(),
  ...buildSchedulePractice(),
  ...buildAmendmentPractice(),
];

const PRACTICE_TARGET_PER_CATEGORY = 100;

const PRACTICE_QUESTIONS = CATEGORY_ORDER.slice(1).flatMap(category =>
  rawPracticeQuestions.filter(question => question.category === category).slice(0, PRACTICE_TARGET_PER_CATEGORY),
);

export const QUESTIONS: Question[] = [...buildPyqArchive(), ...PRACTICE_QUESTIONS];

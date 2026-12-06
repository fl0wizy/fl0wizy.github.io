import { blogPosts } from './posts';
import type { LocalizedText } from './i18n';
export { blogPosts };

// ===== Type definitions =====

export interface BlogPost {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  cover?: string;
  series?: string;
  seriesOrder?: number;
  tocDepth?: number;
  content: string;
  // English body, present when src/content/posts/en/<slug>.md exists.
  // Absent means the post is untranslated and the Korean body is shown instead.
  contentEn?: string;
  date: string; // YYYY-MM-DD HH:MM format
  category: string;
  tags?: string[];
  published: boolean;
}

export interface Category {
  id: string;
  name: LocalizedText;
  icon?: string;
  children?: Category[];
  // Post category ids this category absorbs without appearing as nav entries.
  // Fine-grained kinds (research/study/CTF) that only show as a badge next to a
  // post are collected here.
  mergedIds?: string[];
}

export interface ContactInfo {
  type: 'discord' | 'telegram' | 'linkedin' | 'github' | 'email' | 'code4rena' | 'hackenproof' | 'cantina';
  label: LocalizedText;
  value: string;
  link?: string;
}

export interface Experience {
  title: LocalizedText;
  company: LocalizedText;
  period: LocalizedText;
  // A single paragraph, or a list rendered as bullets.
  description: LocalizedText | LocalizedText[];
  tags: string[];
  current?: boolean;
}

export interface Award {
  title: LocalizedText;
  organizer: LocalizedText;
  period: LocalizedText;
  description: LocalizedText;
  tags: string[];
  // Entries without a placing; rendered with a muted marker and a badge.
  participation?: boolean;
}

export interface Project {
  title: LocalizedText;
  type: LocalizedText;
  year: string;
  // A single paragraph, or a list rendered as bullets.
  description: LocalizedText | LocalizedText[];
  tags: string[];
  link?: string;
}

export interface Education {
  title: LocalizedText;
  institution: LocalizedText;
  subInfo?: LocalizedText;
  period: LocalizedText;
  description: LocalizedText;
  tags: string[];
  current?: boolean;
}

export interface Skill {
  name: LocalizedText;
  category: LocalizedText;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  description: LocalizedText;
  tags: string[];
}

export interface Certification {
  title: LocalizedText;
  issuer: LocalizedText;
  date: string;
}

export interface ProfileData {
  name: string;
  title: LocalizedText;
  bio: LocalizedText;
  profileImage?: string;
  contacts: ContactInfo[];
  experiences: Experience[];
  awards: Award[];
  projects: Project[];
  education: Education[];
  certifications: Certification[];
  skills: Skill[];
}

// ===== Category structure =====
// Edit this structure to change the sidebar category menu.

export const categories: Category[] = [
  { id: 'all', name: { ko: '전체', en: 'All' }, icon: 'grid' },
  {
    id: 'security',
    name: { ko: '보안', en: 'Security' },
    icon: 'shield',
    children: [
      { id: 'web-network', name: 'web/network', icon: 'globe', mergedIds: ['web-security'] },
      {
        id: 'web3-blockchain',
        name: 'web3/blockchain',
        icon: 'zap',
        // Keep the sidebar shallow. research/study/CTF are not things a reader
        // picks -- they only describe the nature of a post -- so they surface as
        // badges (categoryLabels) and collapse into this single node in the list.
        mergedIds: ['research-article', 'study-dev-security', 'wargame-ctf'],
      },
      { id: 'system', name: 'system', icon: 'terminal', mergedIds: ['reversing', 'pwn', 'crypto', 'hardware'] },
    ],
  },
  { id: 'cs', name: 'CS', icon: 'cpu' },
  { id: 'ai', name: 'AI', icon: 'bot' },
  { id: 'development', name: { ko: '개발', en: 'Development' }, icon: 'code' },
  { id: 'travel', name: { ko: '여행', en: 'Travel' }, icon: 'map' },
  { id: 'daily', name: { ko: '일상', en: 'Daily' }, icon: 'user' },
];

// ===== Per-category signature colors =====
// Card badges, the active sidebar row and the post-page accent rule all follow these.
// Desaturated, soft tones so they do not glare against the dark background.
export const categoryColors: Record<string, string> = {
  all: '#a79bea',
  security: '#a79bea', // parent (security) - brand purple (soft)
  'web-network': '#6f9fd8',
  system: '#e6a572',
  cs: '#74c195',
  'web-security': '#6f9fd8', // blue
  'web3-blockchain': '#a79bea', // purple
  'research-article': '#5fc2b2', // teal
  'study-dev-security': '#8b8ee0', // indigo
  'wargame-ctf': '#db8585', // red
  reversing: '#74c195', // green
  pwn: '#e6a572', // orange
  crypto: '#db8fb4', // pink
  hardware: '#bfa07a', // bronze - PCB / solder tone
  ai: '#a3c76d', // lime green (soft)
  development: '#6fbecf', // cyan
  travel: '#d4c277', // amber
  daily: '#9ca3af', // gray
};

// ===== Category id -> display label =====
export const categoryLabels: Record<string, LocalizedText> = {
  all: { ko: '전체', en: 'All' },
  'web-network': 'web/network',
  system: 'system',
  cs: 'CS',
  daily: { ko: '일상', en: 'DAILY' },
  security: { ko: '보안', en: 'SECURITY' },
  'web-security': { ko: '웹 보안', en: 'Web Security' },
  'web3-blockchain': 'web3/blockchain',
  'research-article': { ko: '리서치/아티클', en: 'Research/Article' },
  'study-dev-security': { ko: '스터디', en: 'Study' },
  'wargame-ctf': { ko: '워게임/CTF', en: 'Wargame/CTF' },
  reversing: { ko: '리버싱', en: 'Reversing' },
  pwn: { ko: '시스템 해킹', en: 'Pwn' },
  crypto: { ko: '암호', en: 'Crypto' },
  hardware: { ko: '하드웨어', en: 'Hardware' },
  ai: 'AI',
  development: { ko: '개발', en: 'DEVELOPMENT' },
  travel: { ko: '여행', en: 'TRAVEL' },
};

export function getCategoryColor(id: string): string {
  return categoryColors[id] ?? '#9580ff';
}

export function getCategoryLabel(id: string): LocalizedText {
  return categoryLabels[id] ?? id;
}

export const seriesLabels: Record<string, LocalizedText> = {
  'ai-foundations': { ko: 'AI 학습 노트', en: 'AI Study Notes' },
};

export function getSeriesPosts(series: string): BlogPost[] {
  return blogPosts
    .filter(post => post.published && post.series === series)
    .sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0));
}

// ===== Profile data =====
// Edit this object to change the information on the profile page.

export const profileData: ProfileData = {
  name: 'flowizy',
  title: { ko: '엔지니어 · 보안 연구자', en: 'ENGINEER · SECURITY RESEARCHER' },
  bio: {
    ko: '시스템을 아키텍처 단위로 먼저 그려 놓고, 그 그림이 실제와 어긋나는 자리를 찾는 일을 좋아합니다. 블록체인과 웹 프로토콜을 감사하고 있고, 백엔드와 인증, 배포 파이프라인, 클라우드 인프라를 직접 만들어 보며 얻은 감각이 그 작업에 그대로 쓰입니다.',
    en: 'I like sketching out a system at the architecture level and then hunting for the places where that sketch and the real thing diverge. I audit blockchain and web protocols, and what I picked up building backends, auth, deployment pipelines and cloud infrastructure myself carries straight over into that work.',
  },
  profileImage: '/images/chaegeon.jpg', // profile image path
  contacts: [
    // Security research profiles first: these are the third-party verifiable record.
    { type: 'code4rena', label: 'CODE4RENA', value: '@fl0wizy', link: 'https://code4rena.com/@fl0wizy' },
    { type: 'hackenproof', label: 'HACKENPROOF', value: 'fl0wizy', link: 'https://hackenproof.com/hackers/fl0wizy' },
    { type: 'cantina', label: 'CANTINA', value: 'fl0wizy', link: 'https://cantina.xyz/u/fl0wizy' },
    { type: 'discord', label: 'DISCORD', value: '_flowizy' },
    { type: 'telegram', label: 'TELEGRAM', value: '@chaegunn', link: 'https://t.me/chaegunn' },
    { type: 'linkedin', label: 'LINKEDIN', value: 'Chaegeon Oh', link: 'https://www.linkedin.com/in/chaegeonoh/' },
    { type: 'github', label: 'GITHUB', value: 'fl0wizy', link: 'https://github.com/fl0wizy' },
    { type: 'email', label: { ko: '개인 이메일', en: 'PERSONAL EMAIL' }, value: 'dhcorjs063@gmail.com', link: 'mailto:dhcorjs063@gmail.com' },
    { type: 'email', label: { ko: '학교 이메일', en: 'ACADEMIC EMAIL' }, value: 'dhcorjs@ajou.ac.kr', link: 'mailto:dhcorjs@ajou.ac.kr' },
  ],
  experiences: [
    {
      title: { ko: 'Solana 담당 개발자', en: 'Solana Developer' },
      company: { ko: 'BackwardLabs (GIWA GASOK 액셀러레이터)', en: 'BackwardLabs (GIWA GASOK accelerator)' },
      period: { ko: '2026-08 ~ 현재', en: '2026-08 ~ present' },
      description: {
        ko: '두나무 GIWA 웹3 액셀러레이터 GIWA GASOK 참여 팀에서 암호화폐 납세증명 제품 개발 / Solana 수집·분류 담당 (Phase 3 PRODUCTIZE 진행 중)',
        en: 'Building a crypto tax-proof product in a team of GIWA GASOK, the Dunamu GIWA Web3 accelerator / responsible for Solana ingestion and classification (Phase 3 PRODUCTIZE in progress)',
      },
      tags: ['Solana', 'Data Pipeline', 'Product'],
      current: true,
    },
    {
      title: { ko: 'Layer-A 회장', en: 'President of Layer-A' },
      company: { ko: 'Layer-A (아주대학교 블록체인 학회)', en: 'Layer-A (Blockchain Society, Ajou University)' },
      period: '2026-08 ~ 2027-01',
      description: {
        ko: '아주대학교 블록체인 학회 Layer-A 회장 재임 중',
        en: 'Currently president of Layer-A, the blockchain society at Ajou University',
      },
      tags: ['Blockchain', 'Society Operations', 'Leadership'],
      current: true,
    },
    {
      title: { ko: 'Layer-A 4기 보안 팀장', en: 'Security Team Lead, Layer-A 4th Cohort' },
      company: { ko: 'Layer-A (아주대학교 블록체인 학회)', en: 'Layer-A (Blockchain Society, Ajou University)' },
      period: '2025-08 ~ 2026-02',
      description: {
        ko: 'Web3 보안 스터디 팀 커리큘럼 설계·운영 / Ethernaut·Damn Vulnerable DeFi·onlypwner 전 세트 완주 / 주간 보안 사고 사례 분석 병행',
        en: 'Designed and ran the Web3 security study curriculum / full Ethernaut, Damn Vulnerable DeFi and onlypwner sets / weekly security incident case studies',
      },
      tags: ['Web3 Security', 'Audit', 'Study Group Operations'],
    },
    {
      title: { ko: 'Layer-A 학회원', en: 'Member of Layer-A' },
      company: { ko: 'Layer-A (아주대학교 블록체인 학회)', en: 'Layer-A (Blockchain Society, Ajou University)' },
      period: '2024-08 ~ 2025-07',
      description: {
        ko: '아주대학교 블록체인 학회 Layer-A 학회원으로 활동',
        en: 'Member of Layer-A, the blockchain society at Ajou University',
      },
      tags: ['Blockchain', 'Study Group'],
    },
    {
      title: { ko: '인턴', en: 'Intern' },
      company: 'Hspace',
      period: '2025-07 ~ 2025-08',
      description: {
        ko: '웹·Web3·인프라 전반 실무 경험 / 보안 커뮤니티 프로그램 운영 지원',
        en: 'Hands-on work across web, Web3 and infrastructure / support for security community programs',
      },
      tags: ['Web Security', 'Web3', 'Secureum', 'DEFCON'],
    },
    {
      title: { ko: '제10대 학생회장', en: 'The 10th President of the Student Council' },
      company: { ko: '아주대학교 사이버보안학과', en: 'Ajou University - Department of Cyber Security' },
      period: '2025-02 ~ 2025-12',
      description: [
        {
          ko: '제10대 사이버보안학과 학생회장 (2025-02 ~ 2025-12)',
          en: '10th president of the Department of Cyber Security student council (2025-02 ~ 2025-12)',
        },
        {
          ko: '제9대 사이버보안학과 학생회 Log 집행국 (2024-07 ~ 2024-12)',
          en: 'Executive bureau, Log - 9th Department of Cyber Security student council (2024-07 ~ 2024-12)',
        },
        {
          ko: '제26대 소프트웨어융합대학 학생회 한빛 교육복지국 (2022-02 ~ 2022-12)',
          en: 'Education and welfare bureau, Hanbit - 26th College of Software and Convergence Technology student council (2022-02 ~ 2022-12)',
        },
      ],
      tags: ['Student Council', 'Student Governance', 'Ownership'],
    },
  ],
  awards: [
    {
      title: { ko: '2025-1 아주대학교 파란학기 프로젝트 (수상)', en: '2025-1 Ajou University Paran Semester Project (Awarded)' },
      organizer: { ko: '아주대학교', en: 'Ajou University' },
      period: '2025-03 ~ 2025-06',
      description: {
        ko: '온체인 데이터 분석·시각화 프로젝트로 파란학기 발표회 입상',
        en: 'Placed at the Paran Semester showcase with an on-chain data analysis and visualization project',
      },
      tags: ['Data Analysis', 'Visualization', 'Project'],
    },
    {
      title: { ko: 'DEF CON 33 MetaCTF', en: 'DEF CON 33 MetaCTF' },
      organizer: 'MetaCTF',
      period: '2025-08',
      description: {
        ko: '라스베이거스 DEF CON 33 해외연수 중 현장에서 열린 MetaCTF에 참가',
        en: 'Competed in MetaCTF on site at DEF CON 33 in Las Vegas during an overseas program',
      },
      tags: ['CTF', 'DEF CON'],
      participation: true,
    },
    {
      title: { ko: 'EwhaChain x BNB 아이디어 해커톤 (최우수상)', en: 'EwhaChain x BNB Idea Hackathon (Excellence Award)' },
      organizer: 'EwhaChain x BNB',
      period: '2025-08',
      description: {
        ko: '팀 ChainLab 팀장 / 블록체인 제품 아이디어 기획·발표로 해커톤 최우수상 수상',
        en: 'Team lead of ChainLab / Excellence Award for a blockchain product idea, planned and pitched',
      },
      tags: ['Hackathon', 'Ideation', 'Blockchain'],
    },
    {
      title: { ko: 'Monad Blitz 3rd (4위)', en: 'Monad Blitz 3rd (4th place)' },
      organizer: 'Monad',
      period: '2025-11',
      description: {
        ko: '팀 MonstarX 팀장 / Monad Blitz 3rd 4위 / 구현 완성도와 아이디어 부문 평가',
        en: 'Team lead of MonstarX / 4th place at Monad Blitz 3rd, recognized for build completeness and the idea behind it',
      },
      tags: ['Monad', 'Competition', 'Prototyping'],
    },
    {
      title: { ko: 'ASCII 해커톤 (SecureBridge)', en: 'ASCII Hackathon (SecureBridge)' },
      organizer: 'ASCII',
      period: '2026-01',
      description: {
        ko: '문자로 온 링크를 브라우저보다 먼저 받아 위험도를 판정하고 접속 기록을 블록체인에 남기는 Android 앱 / Flutter 프론트엔드 전체 담당',
        en: 'An Android app that catches links from text messages before the browser, rates their risk and records each visit on a blockchain / built the whole Flutter frontend',
      },
      tags: ['Hackathon', 'Android', 'Flutter'],
      participation: true,
    },
    {
      title: { ko: 'Codegate 2026', en: 'Codegate 2026' },
      organizer: 'Codegate',
      period: '2026',
      description: {
        ko: 'RF I/Q 캡처에 숨은 플래그를 찾는 신호 분석 문제를 LoRa 가설에서 OFDM 구조 분석으로 좁혀 가며 풀이',
        en: 'Worked an RF signal challenge on I/Q captures, narrowing it from a LoRa hypothesis to an OFDM structure analysis',
      },
      tags: ['CTF', 'RF', 'Signal Analysis'],
      participation: true,
    },
    {
      title: { ko: 'Hypersonic CTF 2026 (1위)', en: 'Hypersonic CTF 2026 (1st place)' },
      organizer: 'Hypersonic',
      period: { ko: '2026 상반기', en: 'H1 2026' },
      description: {
        ko: 'Hypersonic CTF 2026 1위 / 스테가노그래피·Crypto 분야 담당 / i_am_a_stegosaurus: PNG 메타데이터의 DNA 코돈에서 평문 앞부분을 얻고 filter byte의 TAPS 힌트로 LFSR을 의심해 Berlekamp-Massey로 키 스트림 복구',
        en: '1st place, Hypersonic CTF 2026 / solved the steganography and crypto challenges / i_am_a_stegosaurus: known plaintext from DNA codons in PNG metadata and a TAPS hint in the filter bytes led to recovering the LFSR keystream with Berlekamp-Massey',
      },
      tags: ['CTF', 'Steganography', 'Crypto'],
    },
    {
      title: { ko: 'KISIA CTF 2026 본선 (9위)', en: 'KISIA CTF 2026 Finals (9th place)' },
      organizer: { ko: 'KISIA (한국정보보호산업협회)', en: 'KISIA (Korea Information Security Industry Association)' },
      period: '2026-08',
      description: {
        ko: '온라인 예선 통과 후 2026-08-09 본선 9위 / 오답 응답을 라벨링 오라클로 전환, CRNN+CTC 인식기 학습으로 CAPTCHA·CAPTCHA V2 체인 해결',
        en: '9th at the finals on 2026-08-09 after the online qualifier / solved the CAPTCHA and CAPTCHA V2 chain by turning the wrong-answer response into a labeling oracle and training a CRNN+CTC recognizer',
      },
      tags: ['CTF', 'Web Security', 'Machine Learning'],
    },
    {
      title: { ko: 'HACKSIUM 2026 BUSAN 본선 진출', en: 'HACKSIUM 2026 BUSAN (Finalist)' },
      organizer: { ko: '부산정보산업진흥원·동남권정보보호클러스터', en: 'Busan IT Industry Promotion Agency & Southeast Information Security Cluster' },
      period: '2026-09',
      description: {
        ko: '해양·항만·위성 OT 시나리오 기반 2일간(2026-09-11 ~ 09-12) Live Fire 사이버 방어전 본선 진출 / 4인 방어팀 팀장',
        en: 'Cleared qualifiers for a two-day live-fire cyber defense final (2026-09-11 to 09-12) on a maritime, port and satellite OT scenario / led a four-person defense team',
      },
      tags: ['Live Fire', 'Blue Team', 'OT Security'],
    },
    {
      title: { ko: 'SoftBank Hackathon 2026 예선', en: 'SoftBank Hackathon 2026 Qualifier' },
      organizer: { ko: 'SoftBank (KOREC·Progate 운영)', en: 'SoftBank (run by KOREC and Progate)' },
      period: { ko: '2026-09-28 ~ 10-04', en: '2026-09-28 ~ 10-04' },
      description: {
        ko: '서류 심사 통과 후 참가 (200/500) / 주제 One Action, Infinite Clouds: AI로 로컬 웹 앱을 클라우드와 온프레미스에 원터치로 배포 / 팀 Orchid에서 Control Plane(오케스트레이터), 화면 전체, 온프레미스 배포 대상 담당',
        en: 'Passed document screening (200 of 500) / theme One Action, Infinite Clouds: one-touch AI deployment of a local web app to cloud and on-premises / on team Orchid I owned the Control Plane (orchestrator), the whole UI and the on-premises target',
      },
      tags: ['Hackathon', 'Cloud', 'On-premises'],
      participation: true,
    },
    {
      title: { ko: 'HITCON CTF 2026 (4위)', en: 'HITCON CTF 2026 (4th place)' },
      organizer: 'HITCON',
      period: { ko: '2026-10-23 ~ 10-25', en: '2026-10-23 ~ 10-25' },
      description: {
        ko: 'Korea Hacking Club Alliance 팀으로 출전해 최종 4위',
        en: 'Final rank 4th with team Korea Hacking Club Alliance',
      },
      tags: ['CTF', 'International'],
    },
    {
      title: { ko: 'SoftBank Hackathon 2026 본선', en: 'SoftBank Hackathon 2026 Finals' },
      organizer: { ko: 'SoftBank (KOREC·Progate 운영)', en: 'SoftBank (run by KOREC and Progate)' },
      period: { ko: '2026-11-02 ~ 11-08', en: '2026-11-02 ~ 11-08' },
      description: {
        ko: '예선 대회 통과 후 참가 (45/200) / 주제 Beyond Lock-In: 가동 중인 시스템을 멈추지 않고 다른 클라우드나 온프레미스로 옮기는 멀티 클라우드 관리 플랫폼 / 팀 Iron에서 보안과 온프레미스 담당 / AWS와 온프레미스 사이 양방향 DB 이전을 실측해 컷오버 쓰기 멈춤 75ms·50ms, 남은 자원 0',
        en: 'Advanced from the qualifier (45 of 200) / theme Beyond Lock-In: a multi-cloud platform that moves a running system to another cloud or on-premises without stopping it / on team Iron I owned security and on-premises / measured two-way database migration between AWS and on-premises: write pause at cutover of 75 ms and 50 ms, zero leftover resources',
      },
      tags: ['Hackathon', 'Cloud Migration', 'Security'],
      participation: true,
    },
    {
      title: { ko: 'ACDC 2026 본선 (9위)', en: 'ACDC 2026 Finals (9th place)' },
      organizer: 'ACDC 2026',
      period: '2026-12',
      description: {
        ko: 'AI 에이전트 보안 대회 / 팀장 / 예선은 LLM 파이프라인의 프롬프트 인젝션 문제, 본선은 에이전트가 불러오는 스킬로 공격하고 에이전트 행동을 감시하는 모니터로 방어하는 라운드제 공방전 / 7라운드에서 팀 모니터가 상대 공격 199건 중 198건 탐지',
        en: 'AI agent security contest / team lead / qualifiers were prompt-injection challenges on LLM pipelines; the finals were a round-based attack-and-defense game, attacking through a skill the agent loads and defending with a monitor that watches agent actions / in round 7 our monitor caught 198 of 199 opposing attacks',
      },
      tags: ['AI Security', 'Prompt Injection', 'Attack-Defense'],
    },
    {
      title: { ko: '버그바운티와 오디트 컨테스트', en: 'Bug Bounties & Audit Contests' },
      organizer: 'HackenProof · Cantina · Code4rena · Bugcrowd · FSEC',
      period: '2026-03 ~ 2026-12',
      description: {
        ko: 'Cetus High (보상 $3,000) / Zendex Critical / NEAR Protocol 유효 판정 / 금융보안원 FSEC 금융권 버그바운티 포상 / Cantina Revert v4lend 5건 인정 (High 3, Medium 2) / Cantina Morpho Midnight 4건 인정 / Code4rena Chainlink Payment Abstraction V2 Medium (리더보드 11위)',
        en: 'Cetus High ($3,000 bounty) / Zendex Critical / NEAR Protocol rated valid / FSEC Korean financial-sector bug bounty rewarded / Cantina Revert v4lend 5 accepted (3 High, 2 Medium) / Cantina Morpho Midnight 4 accepted / Code4rena Chainlink Payment Abstraction V2 Medium (rank 11)',
      },
      tags: ['Bug Bounty', 'Audit Contest', 'Web3 Security'],
    },
  ],
  projects: [
    {
      title: { ko: 'ChainWard - 온체인 프롬프트 인젝션 가드 (OSS)', en: 'ChainWard - On-chain Prompt Injection Guard (OSS)' },
      type: { ko: '오픈소스 · AI 보안', en: 'Open Source & AI Security' },
      year: '2026-07 ~ 2026-11 · ongoing',
      description: [
        {
          ko: '2026 오픈소스 개발자대회 출품작, 팀장 / 1차 심사 통과 후 라이선스 검증 단계 진행 중',
          en: 'Entry to the 2026 Open Source Developer Contest as team lead / passed the first round, now in license review',
        },
        {
          ko: '문제: 토큰 이름·NFT 메타데이터·트랜잭션 메모는 누구나 쓰는 문자열인데, AI 에이전트가 이를 프롬프트에 넣으면 데이터가 지시로 읽힘',
          en: 'Problem: token names, NFT metadata and transaction memos are attacker-writable strings, and an agent that pastes them into a prompt can read data as instructions',
        },
        {
          ko: '5계층 탐지(구조·패턴·분류기·기만·차등 해석) + 라이브러리 / ElizaOS 플러그인 / 코드 수정 없는 프록시 3개 진입점',
          en: 'Five detection layers (structure, pattern, classifier, deception, differential parsing) behind three entry points: library, ElizaOS plugin, and a zero-code proxy',
        },
        {
          ko: 'npm 배포(chainward, @chainwards/eliza) / 런타임 의존성 0 · 테스트 312개 · MIT',
          en: 'Published on npm (chainward, @chainwards/eliza) / zero runtime dependencies, 312 tests, MIT',
        },
        {
          ko: '264회 실측: 설득이 필요 없는 공격(활성 마크다운 통과)은 모델 정렬만으로 79.2% 새어 나가고 가드 적용 시 0% / 오탐 0% · 유용성 100% 유지',
          en: 'Measured over 264 calls: attacks that need no persuasion (active markdown pass-through) leak 79.2% of the time on model alignment alone and 0% with the guard / 0% false positives, 100% utility kept',
        },
      ],
      tags: ['TypeScript', 'LLM Security', 'Prompt Injection', 'npm'],
      link: 'https://github.com/onchain-guard/ChainWard',
    },
    {
      title: { ko: '기와대장 - Solana 수집·분류 엔진', en: 'daejang - Solana Ingestion & Classification Engine' },
      type: { ko: '백엔드 · 데이터 파이프라인', en: 'Backend & Data Pipeline' },
      year: '2026-08 ~ ongoing',
      description: [
        {
          ko: 'BackwardLabs(GIWA 액셀러레이터)의 암호화폐 납세증명 제품 / Go 백엔드의 Solana 어댑터 단독 설계·구현, 머지된 PR 30건 이상',
          en: 'Crypto tax-proof product at BackwardLabs (GIWA accelerator) / sole designer and implementer of the Solana adapter in the Go backend, 30+ merged PRs',
        },
        {
          ko: '수집: RPC 왕복 0.47초로 3만 건 계정이 15분 예산을 넘겨, 동시 8 워커 + 중단 지점 재개형으로 재설계 / 부분 성공 대신 전체 실패를 택함(조용한 누락 = 미신고)',
          en: 'Ingestion: at 0.47s per RPC round trip a 30k-transaction account blew the 15-minute budget, so it became a resumable pipeline with 8 workers that fails the whole batch rather than passing a partial one (silent loss = an unfiled return)',
        },
        {
          ko: '재처리: 원본 응답 append-only 보관 + 해석 분리로 규칙 변경 시 RPC 0회 재실행, 결과는 덮어쓰지 않고 리비전 추가',
          en: 'Reprocessing: raw responses kept append-only and interpretation separated, so a rule change re-runs with zero RPC calls and appends a revision',
        },
        {
          ko: '분류: 잔고 차이 → 명령 구조 → 이름 순으로 신뢰도 계층화 / 이름은 sha256("global:<명령명>") 앞 8바이트 검산 통과분만 채택, 미확정은 사유를 달아 보류',
          en: 'Classification: balance deltas, then instruction structure, then names, in order of trust / names accepted only when sha256("global:<name>")[:8] matches, anything unresolved deferred with a reason',
        },
        {
          ko: '결과: 실행 로그의 명령 이름으로 미결 4,212건 → 2건 / 단계 간 건수 대사 테스트로 저장 33,223건 중 4,359건만 넘기던 무오류 누락 결함 검출',
          en: 'Results: execution-log instruction names cut unresolved transactions from 4,212 to 2 / a stage-to-stage count reconciliation test caught a silent bug that forwarded only 4,359 of 33,223 stored rows',
        },
      ],
      tags: ['Go', 'Solana', 'PostgreSQL', 'Data Pipeline'],
    },
    {
      title: { ko: 'hack-tree - 보안 지식 학습 플랫폼', en: 'hack-tree - Security Knowledge Learning Platform' },
      type: { ko: '풀스택 · DevSecOps', en: 'Full-stack & DevSecOps' },
      year: '2026-07 ~ 2026-08',
      description: [
        {
          ko: 'Whois 정보보안 동아리 부원 교육을 위해 연 초대제 학습 플랫폼 / 웹 해킹·포너블·CS·커널 533개 보안 노드를 트리와 공격 체인 그래프로 탐색 / 기획부터 운영까지 1인',
          en: 'Invite-only learning platform opened to train members of the Whois infosec club / 533 security nodes across web hacking, pwnable, CS and kernel as a tree and attack-chain graph / planned, built and run by one person',
        },
        {
          ko: '인증·RBAC 자체 구현: 초대 기반 가입, IDOR 방지, argon2, rate limiting / pytest 114건으로 경계조건 고정',
          en: 'Auth and RBAC from scratch: invite-based signup, IDOR prevention, argon2, rate limiting / boundaries pinned by 114 pytest cases',
        },
        {
          ko: 'GitHub Actions → GHCR → SSH CI/CD, 헬스체크 실패 시 자동 롤백',
          en: 'GitHub Actions → GHCR → SSH CI/CD with automatic rollback on failed health checks',
        },
        {
          ko: 'Terraform·cloud-init 기반 GCP IaC / 빌드·운영 과정 자체를 컨테이너·클라우드 훈련장으로 삼은 것이 설계 목표',
          en: 'GCP infrastructure as code with Terraform and cloud-init / the build and operation themselves were the training ground',
        },
      ],
      tags: ['Next.js', 'FastAPI', 'Terraform', 'CI/CD', 'DevSecOps'],
    },
    {
      title: { ko: 'BonDA - DA 생태계 위협 모델링·모니터링', en: 'BonDA - Threat Modeling & Monitoring for the DA Ecosystem' },
      type: { ko: '위협 모델링 · 취약점 연구', en: 'Threat Modeling & Vulnerability Research' },
      year: '2026-05 ~ 2026-06',
      description: [
        {
          ko: '73개 L2, 총 $35.98B를 떠받치는 데이터 가용성 계층 4종(EthereumDA/PeerDAS, EigenDA, Celestia, Avail) STRIDE 위협 모델링',
          en: 'STRIDE threat modeling of four data availability layers (EthereumDA/PeerDAS, EigenDA, Celestia, Avail) securing $35.98B across 73 L2s',
        },
        {
          ko: '이더리움 풀노드(EL·CL) 직접 운영해 데이터 수집 + 실시간 모니터링 대시보드',
          en: 'Self-operated Ethereum full nodes (EL, CL) for data collection, plus a real-time monitoring dashboard',
        },
        {
          ko: 'PoC·CVSS 3.1 포함 정식 취약점 리포트 9건 / 예: EigenDA 오퍼레이터 DoS - gRPC 플러딩 PoC로 CPU 약 800% 포화 실측',
          en: '9 formal vulnerability reports with PoCs and CVSS 3.1 scores / e.g. EigenDA operator DoS - gRPC flood PoC measured at roughly 800% CPU saturation',
        },
      ],
      tags: ['STRIDE', 'DA Layer', 'PoC', 'CVSS'],
      link: 'https://upside4th.gitbook.io/bonda',
    },
    {
      title: { ko: '블록체인 감사 프로젝트', en: 'Blockchain Audit Project' },
      type: { ko: 'DeFi 보안 · 감사', en: 'DeFi Security & Audit' },
      year: '2025-07 ~ 2026',
      description: {
        ko: '크로스체인 자산 시스템 Flare FAsset 5주 감사를 시작으로 Trader Joe·Ekubo(DEX), Rootstock(사이드체인), Centrifuge v3.1(RWA)까지 참여자별 공격 벡터 도출 방법론 확장',
        en: 'From a five-week audit of Flare FAsset (cross-chain assets) through Trader Joe and Ekubo (DEX), Rootstock (sidechain) and Centrifuge v3.1 (RWA) - an audit methodology built on deriving attack vectors per participant',
      },
      tags: ['EVM', 'Solidity', 'Audit', 'RWA'],
    },
    {
      title: { ko: '온체인 데이터 시각화', en: 'On-chain Data Visualization' },
      type: { ko: '데이터 분석 · 시각화', en: 'Data Analytics & Visualization' },
      year: '2025-03 ~ 2025-06',
      description: [
        {
          ko: 'Cosmos SDK 기반 체인의 2년치 트랜잭션 약 2억 건을 적재하고, 어떤 토큰에 돈이 몰리고 어느 체인을 거쳐 움직이는지를 비전공자도 읽을 수 있는 가시화 맵으로 구성',
          en: 'Loaded about 200 million transactions covering two years of Cosmos SDK chains and turned them into maps that non-specialists can read: which tokens draw money and which chains it moves through',
        },
        {
          ko: '노드 맵, 히트맵, 트리맵 등 6가지 표현을 같은 데이터에 붙여 비교 / 2년치를 3개월 단위 동심원과 타임라인으로 나눠 시계열 변화를 표현',
          en: 'Put six views (node maps, heatmaps, treemaps and more) on the same data to compare what each shows best / split two years into 3-month rings with a timeline to show change over time',
        },
        {
          ko: '3인 팀에서 UI 설계, 수집부터 화면까지 파이프라인 설계, Vue 프론트엔드 담당 / 체인 내부 단위(uatom)와 표시 이름(ATOM), 송수신 체인을 따로 저장해 IBC로 체인을 건너는 흐름까지 추적',
          en: 'Team of 3: owned UI design, the pipeline from collection to screen, and the Vue frontend / stored base units (uatom) apart from display names (ATOM) and recorded source and destination chains to trace IBC transfers',
        },
        {
          ko: '아주대 파란학기제 2025-1 성과발표 수상',
          en: 'Award at the Ajou Paran Semester 2025-1 showcase',
        },
      ],
      tags: ['Cosmos SDK', 'Vue.js', 'D3.js', 'Spring Boot'],
      link: 'https://github.com/paran-timestamper/blockchain-analytics',
    },
  ],
  education: [
    {
      title: { ko: '사이버보안학과', en: 'Department of Cyber Security' },
      institution: { ko: '아주대학교', en: 'Ajou University' },
      subInfo: { ko: '사이버보안 학사', en: 'B.S. in Cyber Security' },
      period: { ko: '2022-03 ~ 2027-08 (졸업 예정)', en: '2022-03 ~ 2027-08 (expected)' },
      description: {
        ko: '시스템 보안과 탈중앙화를 네트워크 계층까지 학습 / 정보보호 동아리 Whois·블록체인 학회 Layer-A 활동',
        en: 'Systems security and decentralization, down to the network layer those systems communicate over / active in the Whois information security club and the Layer-A blockchain society',
      },
      tags: ['Systems Security', 'Operating Systems', 'Networking'],
      current: true,
    },
    {
      title: { ko: 'HuntingMaster(KISA) 웹/Web3 트랙 교육생', en: 'HuntingMaster (KISA) Web/Web3 Track Trainee' },
      institution: 'KISA',
      subInfo: { ko: '우수 수료 - Audit4ce 팀장', en: 'Distinguished graduate - Team lead, Audit4ce' },
      period: '2025-07 ~ 2025-10',
      description: {
        ko: '웹 해킹 이론과 DeFi(MEV, 생태계 구조) 학습 / Web3 감사 프로젝트(Flare FAsset, Trader Joe)에서 Audit4ce 팀장 역임',
        en: 'Web hacking theory and DeFi (MEV, ecosystem structure) / team lead of Audit4ce on Web3 audit projects (Flare FAsset, Trader Joe)',
      },
      tags: ['Web Security', 'Web3', 'Audit', 'Bug Bounty'],
    },
    {
      title: { ko: 'Upside Academy 4기', en: 'Upside Academy 4th' },
      institution: 'Theori x Dunamu',
      subInfo: 'A.K.A flowizy',
      period: '2026-02 ~ 2026-06',
      description: {
        ko: '밸류체인·EVM·DeFi·암호학·클라우드/인프라·LLM 보안·ERC-4337 공수 교육 과정 수료 / 캡스톤으로 DA 위협 모델링 프로젝트 BonDA 수행',
        en: 'Offensive and defensive coursework across value chain, EVM, DeFi, cryptography, cloud/infrastructure, LLM security and ERC-4337 / BonDA, a DA threat-modeling project, delivered as the capstone',
      },
      tags: ['Solidity', 'Foundry', 'Web3', 'Audit', 'Threat Modeling'],
    },
  ],
  certifications: [
    {
      title: 'JLPT N2',
      issuer: { ko: '일본국제교류기금 · 일본국제교육지원협회 (JLPT)', en: 'Japan Educational Exchanges and Services (Japanese-Language Proficiency Test)' },
      date: '2024-07',
    },
    {
      title: { ko: '정보처리기능사', en: 'Craftsman Information Processing' },
      issuer: { ko: '한국산업인력공단', en: 'Human Resources Development Service of Korea (HRD Korea)' },
      date: '2022-12',
    },
    {
      title: { ko: '운전면허 2종 보통', en: "Driver's License (Class 2, Ordinary)" },
      issuer: { ko: '경찰청', en: 'Korean National Police Agency' },
      date: '2021-02',
    },
  ],
  skills: [
    {
      name: { ko: '백엔드', en: 'Backend' },
      category: { ko: '서버 · 데이터', en: 'Server & Data' },
      level: 'intermediate',
      description: {
        ko: 'Go·Python·TypeScript / 레이트 리밋 걸린 외부 API 대상 동시·재개형 수집 파이프라인 설계 / 원본 append-only 보관으로 재처리 비용을 외부 호출 0회로',
        en: 'Go, Python and TypeScript / concurrent, resumable ingestion pipelines against rate-limited external APIs / append-only raw storage so reprocessing costs zero external calls',
      },
      tags: ['Go', 'Python', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    },
    {
      name: { ko: '인프라 / DevOps', en: 'Infra / DevOps' },
      category: { ko: '클라우드 · 배포', en: 'Cloud & Delivery' },
      level: 'intermediate',
      description: {
        ko: 'Docker·GCP·Terraform·cloud-init으로 인프라 코드화·운영 / GitHub Actions -> GHCR -> SSH 배포에 헬스체크·자동 롤백',
        en: 'Infrastructure codified and operated with Docker, GCP, Terraform and cloud-init / GitHub Actions to GHCR to SSH delivery with health checks and automatic rollback',
      },
      tags: ['Docker', 'GCP', 'Terraform', 'GitHub Actions', 'CI/CD'],
    },
    {
      name: { ko: 'Web3 보안', en: 'Web3 security' },
      category: { ko: '스마트 컨트랙트', en: 'Smart Contracts' },
      level: 'intermediate',
      description: {
        ko: 'Foundry 기반 EVM 감사 / STRIDE 위협 모델링 / DEX·렌딩·퍼프 DEX·스테이킹 DeFi 불변식 분석',
        en: 'EVM audits with Foundry / STRIDE threat modeling / DeFi invariant analysis across DEX, lending, perp DEX and staking',
      },
      tags: ['Solidity', 'EVM', 'Foundry', 'STRIDE'],
    },
    {
      name: { ko: '웹 보안', en: 'Web Security' },
      category: { ko: '네트워크 보안', en: 'Network Security' },
      level: 'intermediate',
      description: {
        ko: 'SQLi·XSS·SSRF·인가 우회 전반 워게임 경험',
        en: 'Extensive wargame experience across SQLi, XSS, SSRF and authorization bypass',
      },
      tags: ['Burp Suite', 'XSS', 'SQLi', 'SSRF', 'JWT'],
    },
    {
      name: { ko: '포너블', en: 'Pwnable' },
      category: { ko: '시스템 해킹', en: 'System Hacking' },
      level: 'intermediate',
      description: {
        ko: '스택·힙 익스플로잇 / ROP·포맷 스트링·tcache / 완화 기법 우회 중심',
        en: 'Stack and heap exploitation / ROP, format string, tcache / centered on bypassing mitigations',
      },
      tags: ['ROP', 'Heap', 'Tcache', 'Format String'],
    },
  ],
};

// ===== Utility functions =====

export function resolveCategoryId(categoryId: string, list: Category[] = categories): string {
  for (const category of list) {
    if (category.id === categoryId || category.mergedIds?.includes(categoryId)) return category.id;
    if (category.children) {
      const resolved = resolveCategoryId(categoryId, category.children);
      if (resolved !== categoryId) return resolved;
    }
  }
  return categoryId;
}

/**
 * Counts the posts in a category.
 */
// Collect the node and every descendant id from the category tree.
// Parent categories (security, web3-blockchain) collect posts directly and through
// descendants and legacy format IDs; this list keeps all of those paths visible
// when a parent category is selected.
// Returns null for an id that is not in the tree.
function collectSubtreeIds(categoryId: string, list: Category[] = categories): string[] | null {
  for (const category of list) {
    if (category.id === categoryId) {
      const ids: string[] = [];
      const walk = (node: Category) => {
        ids.push(node.id);
        node.mergedIds?.forEach(mergedId => ids.push(mergedId));
        node.children?.forEach(walk);
      };
      walk(category);
      return ids;
    }

    if (category.children) {
      const found = collectSubtreeIds(categoryId, category.children);
      if (found) {
        return found;
      }
    }
  }

  return null;
}

function matchesCategory(categoryId: string): (post: BlogPost) => boolean {
  const resolved = resolveCategoryId(categoryId);
  const ids = new Set(collectSubtreeIds(resolved) ?? [resolved]);
  return post => post.published && ids.has(post.category);
}

export function getPostCountByCategory(categoryId: string): number {
  if (categoryId === 'all') {
    return blogPosts.filter(post => post.published).length;
  }
  return blogPosts.filter(matchesCategory(categoryId)).length;
}

/**
 * Returns the posts in a given category.
 */
export function getPostsByCategory(categoryId: string): BlogPost[] {
  if (categoryId === 'all') {
    return blogPosts.filter(post => post.published);
  }
  return blogPosts.filter(matchesCategory(categoryId));
}

/**
 * Finds a post by id.
 */
export function getPostById(id: string): BlogPost | undefined {
  return blogPosts.find(post => post.id === id);
}

/**
 * Returns the posts that sit next to a given one in reading order.
 *
 * Neighbours are taken from the post's own category and ordered oldest first,
 * so a series reads front to back. `blogPosts` arrives newest first, hence the
 * reversal. Posts outside the category are skipped: jumping from the last web
 * security post into an unrelated travel entry would not be a "next post".
 */
export function getAdjacentPosts(id: string): {
  prev: BlogPost | undefined;
  next: BlogPost | undefined;
} {
  const current = getPostById(id);
  if (!current || !current.published) return { prev: undefined, next: undefined };

  if (current.series) {
    const series = getSeriesPosts(current.series);
    const index = series.findIndex(post => post.id === id);
    return { prev: series[index - 1], next: series[index + 1] };
  }

  // Standalone concept notes stay outside a numbered reading sequence.
  const ordered = blogPosts
    .filter(post => post.published && !post.series && post.category === current.category)
    .slice()
    .reverse();

  const index = ordered.findIndex(post => post.id === id);
  if (index === -1) return { prev: undefined, next: undefined };

  return { prev: ordered[index - 1], next: ordered[index + 1] };
}

/**
 * Converts a date string into an "about N hr ago" form.
 */
export function getRelativeTime(dateString: string): string {
  const date = new Date(dateString.replace(' ', 'T'));
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffDays / 365);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `about ${diffMins} min ago`;
  if (diffHours < 24) return `about ${diffHours} hr ago`;
  if (diffDays < 7) return `about ${diffDays} d ago`;
  if (diffWeeks < 4) return `about ${diffWeeks} wk ago`;
  if (diffMonths < 12) return `about ${diffMonths} mo ago`;
  return `about ${diffYears} yr ago`;
}

/**
 * Converts a date string into "YYYY-MM-DD / HH:MM".
 */
export function formatDate(dateString: string): string {
  const [datePart, timePart] = dateString.split(' ');
  return `${datePart} / ${timePart}`;
}

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

/**
 * Builds the table of contents by extracting only top-level headings (h2, `##`)
 * from the markdown body, in order. h1 (the post title) and h3 (sub-headings) are
 * excluded because they make the TOC too dense. The ids assigned here (`heading-N`)
 * use the same numbering as the ids Post attaches to h2 at render time, so TOC
 * clicks and scroll tracking line up exactly. (`#` inside fenced code is skipped.)
 */
// A post can opt into nested headings with tocDepth; the default remains h2.
export function extractHeadings(content: string, maxLevel = 2): TocHeading[] {
  const lines = content.split('\n');
  const out: TocHeading[] = [];
  let inFence = false;
  let i = 0;
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (!m) continue;
    if (m[1].length < 2 || m[1].length > maxLevel) continue; // h2 by default; nested headings when requested
    const text = m[2]
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/\\([~_*`])/g, '$1')
      .replace(/[*_`]/g, '')
      .trim();
    out.push({ id: `heading-${i}`, text, level: m[1].length });
    i++;
  }
  return out;
}

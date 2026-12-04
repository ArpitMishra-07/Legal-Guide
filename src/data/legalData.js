import { COLORS } from '../theme';

export const DISCLAIMER_TEXT =
  'Educational legal awareness only — not formal legal advice. Local laws, court rulings, and specific facts affect how rules apply.';

export const LEGAL_SECTIONS = [
  {
    id: 'fundamental',
    title: 'Fundamental Rights',
    subtitle: 'Core rights protecting individuals against unfair or arbitrary state action.',
    accentColor: COLORS.fundamental,
    segments: [
      {
        id: 'equality-expression',
        title: 'Equality & Free Expression',
        summary: 'Equal treatment before the law, non-discrimination, and freedom of expression.',
        placards: [
          {
            id: 'eq-1',
            badge: 'Equality',
            title: 'Equality Before the Law',
            rule: 'The state must treat similarly placed people equally and cannot act arbitrarily.',
            keyTakeaway: 'Laws and official actions must be fair, reasonable, and non-arbitrary.',
          },
          {
            id: 'eq-2',
            badge: 'Non-Discrimination',
            title: 'Fair Access Without Bias',
            rule: 'Access to public spaces and opportunities cannot be denied on prohibited grounds like religion, race, caste, sex, or birthplace.',
            keyTakeaway: 'Public facilities and equal opportunity remain protected from unfair bias.',
          },
          {
            id: 'eq-3',
            badge: 'Expression',
            title: 'Freedom of Speech & Reasonable Limits',
            rule: 'People can express ideas and opinions, subject to lawful limits for public order, security, and defamation.',
            keyTakeaway: 'Free expression is protected, but unlawful harm or incitement is not.',
          },
        ],
        mcqs: [
          {
            id: 'eq-q1',
            question: 'What does equal protection of the laws mainly prevent?',
            options: [
              'Arbitrary or unreasonable discrimination by the state',
              'Paying lawful taxes',
              'Following speed limits',
              'Signing a contract',
            ],
            correctIndex: 0,
            explanation: 'Equal protection requires fair, non-arbitrary treatment of similarly placed people.',
          },
          {
            id: 'eq-q2',
            question: 'How does freedom of speech work in practice?',
            options: [
              'It allows any statement with zero limits',
              'It protects expression while allowing lawful limits such as public order or defamation',
              'It applies only in courtrooms',
              'It cancels all other laws',
            ],
            correctIndex: 1,
            explanation: 'Expression is protected, but the law allows reasonable limits like defamation or public order.',
          },
        ],
      },
      {
        id: 'liberty-remedies',
        title: 'Personal Liberty & Remedies',
        summary: 'Protection of life and personal liberty plus the right to seek legal remedies.',
        placards: [
          {
            id: 'lib-1',
            badge: 'Personal Liberty',
            title: 'Fair Procedure for Life & Liberty',
            rule: 'Personal liberty cannot be taken away except through a fair, just, and lawful procedure.',
            keyTakeaway: 'Any restriction on personal freedom must follow valid law and fair process.',
          },
          {
            id: 'lib-2',
            badge: 'Remedies',
            title: 'Right to Approach Courts',
            rule: 'Individuals can approach courts for relief when fundamental rights are violated.',
            keyTakeaway: 'Courts give practical teeth to rights through enforceable orders.',
          },
        ],
        mcqs: [
          {
            id: 'lib-q1',
            question: 'Why are legal remedies important for fundamental rights?',
            options: [
              'They allow people to approach courts to enforce rights when violated',
              'They remove the need for written laws',
              'They apply only to companies',
              'They skip court review',
            ],
            correctIndex: 0,
            explanation: 'A legal remedy lets a person seek court protection when a right is infringed.',
          },
        ],
      },
    ],
  },
  {
    id: 'emergency',
    title: 'Emergency Rights',
    subtitle: 'Key protections during urgent situations such as arrest or housing disputes.',
    accentColor: COLORS.emergency,
    segments: [
      {
        id: 'arrest-rights',
        title: 'Arrest & Police Custody',
        summary: 'Know why you are arrested, inform someone close, and seek legal help promptly.',
        placards: [
          {
            id: 'arr-1',
            badge: 'Grounds of Arrest',
            title: 'Right to Know Why You Are Arrested',
            rule: 'Stay calm, avoid physical resistance, and ask clearly for the reason for arrest.',
            keyTakeaway: 'Knowing the grounds of arrest helps you understand the situation safely.',
          },
          {
            id: 'arr-2',
            badge: 'Inform Someone',
            title: 'Inform Family, Friend, or Lawyer',
            rule: 'A person in custody generally has the right to have family, a friend, or a lawyer informed.',
            keyTakeaway: 'Let someone close know your location and status as soon as possible.',
          },
          {
            id: 'arr-3',
            badge: 'Magistrate & Counsel',
            title: 'Legal Counsel & Timely Court Production',
            rule: 'You can consult a lawyer and must be brought before a magistrate within the prescribed time limit (commonly 24 hours, excluding travel).',
            keyTakeaway: 'Judicial review within the time limit checks continued custody.',
          },
        ],
        mcqs: [
          {
            id: 'arr-q1',
            question: 'What is a safe and lawful first step during an arrest?',
            options: [
              'Physically resist and argue',
              'Stay calm, avoid resistance, and ask the grounds of arrest',
              'Sign blank papers quickly',
              'Hide your identity when lawfully required',
            ],
            correctIndex: 1,
            explanation: 'Staying calm and asking why you are being arrested protects your safety and clarity.',
          },
          {
            id: 'arr-q2',
            question: 'Why is informing family, a friend, or a lawyer important after an arrest?',
            options: [
              'Someone knows your whereabouts and can arrange legal help',
              'It cancels all court dates',
              'It stops police records',
              'It replaces court hearings',
            ],
            correctIndex: 0,
            explanation: 'Notifying a trusted contact or lawyer helps ensure transparency and legal support.',
          },
        ],
      },
      {
        id: 'tenant-rights',
        title: 'Tenant & Housing Protections',
        summary: 'Protection against forced eviction, utility cut-offs, and unfair deposit loss.',
        placards: [
          {
            id: 'ten-1',
            badge: 'Due Process',
            title: 'No Forceful Self-Help Eviction',
            rule: 'A landlord generally cannot force you out, change locks, or throw out belongings without due legal process.',
            keyTakeaway: 'Keep written agreements, rent receipts, and messages as proof.',
          },
          {
            id: 'ten-2',
            badge: 'Utilities',
            title: 'Essential Services Protection',
            rule: 'Cutting off basic utilities like water or electricity to pressure a tenant is generally restricted.',
            keyTakeaway: 'Record dates, bills, and written notices if utilities are cut.',
          },
          {
            id: 'ten-3',
            badge: 'Security Deposit',
            title: 'Records & Deposit Return',
            rule: 'Keep a written lease, payment proof, and move-in/move-out condition notes.',
            keyTakeaway: 'Normal wear and tear differs from actual damage.',
          },
        ],
        mcqs: [
          {
            id: 'ten-q1',
            question: 'Can a landlord normally lock out a tenant or cut water supply to force immediate eviction?',
            options: [
              'Yes, at any time without notice',
              'Generally no—eviction disputes require proper notice and legal process',
              'Yes, whenever rent is paid online',
              'Only on weekends',
            ],
            correctIndex: 1,
            explanation: 'Tenancy rules generally require lawful notice and due process rather than forced lockouts.',
          },
        ],
      },
    ],
  },
  {
    id: 'student',
    title: 'Student Rights',
    subtitle: 'Protections around fair disciplinary process, safety, and personal privacy.',
    accentColor: COLORS.student,
    segments: [
      {
        id: 'fair-process-campus',
        title: 'Fair Process & Campus Safety',
        summary: 'Fair hearing before major penalties, anti-ragging/harassment rules, and record-keeping.',
        placards: [
          {
            id: 'stu-1',
            badge: 'Fair Hearing',
            title: 'Notice of Allegations & Chance to Respond',
            rule: 'Before serious disciplinary penalties are taken, a student should know the issue and get a fair chance to respond.',
            keyTakeaway: 'Keep copies of notices, emails, and academic records.',
          },
          {
            id: 'stu-2',
            badge: 'Safe Campus',
            title: 'Protection from Ragging & Harassment',
            rule: 'Campuses must maintain safe environments and address ragging or harassment through proper channels.',
            keyTakeaway: 'Report abuse or threats promptly to official bodies or helplines.',
          },
        ],
        mcqs: [
          {
            id: 'stu-q1',
            question: 'What is a core part of fair process in a serious disciplinary matter?',
            options: [
              'Punishment with no notice at all',
              'Being told the allegation and given a fair chance to respond',
              'Deleting all emails right away',
              'Never keeping receipts',
            ],
            correctIndex: 1,
            explanation: 'Fair process involves knowing what is alleged and having a fair opportunity to reply.',
          },
        ],
      },
      {
        id: 'student-privacy',
        title: 'Privacy & Personal Belongings',
        summary: 'Boundaries around personal phones, private accounts, and non-consensual media.',
        placards: [
          {
            id: 'prv-1',
            badge: 'Device Privacy',
            title: 'Personal Phones & Accounts',
            rule: 'Personal devices and private accounts contain sensitive data and merit privacy care.',
            keyTakeaway: 'Use strong locks and separate personal logins from shared lab computers.',
          },
          {
            id: 'prv-2',
            badge: 'Consent',
            title: 'Non-Consensual Photos & Videos',
            rule: 'Recording or sharing private images or videos without consent violates privacy and can carry serious legal liability.',
            keyTakeaway: 'Never forward non-consensual media; preserve evidence if affected.',
          },
        ],
        mcqs: [
          {
            id: 'prv-q1',
            question: 'What should you do if someone asks you to forward private, non-consensual photos or videos?',
            options: [
              'Forward them to one friend',
              'Do not forward them, and preserve evidence if needed to report',
              'Post them on a public group',
              'Share them in a chat first',
            ],
            correctIndex: 1,
            explanation: 'Avoid forwarding non-consensual media because sharing increases harm and legal risk.',
          },
        ],
      },
    ],
  },
];
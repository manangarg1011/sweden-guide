'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  BriefcaseBusiness,
  ExternalLink,
  FileCheck2,
  HeartPulse,
  HelpCircle,
  Home,
  Landmark,
  Phone,
  Scale,
  Search,
  ShieldCheck,
  ShoppingBag,
  TreePine,
  Users,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import TopicHero from '@/components/TopicHero';
import ProgressChecklist, { type ChecklistItem } from '@/components/ProgressChecklist';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import CollapsibleSection from '@/components/CollapsibleSection';
import TabSwitcher, { type TabOption } from '@/components/TabSwitcher';

type RightTrack = 'workplace' | 'consumer' | 'tenant' | 'family-health';
type CourtTrack = 'general' | 'administrative';

const rightTrackOptions: readonly TabOption<RightTrack>[] = [
  { value: 'workplace', label: 'Workplace', icon: BriefcaseBusiness },
  { value: 'consumer', label: 'Consumer', icon: ShoppingBag },
  { value: 'tenant', label: 'Tenant & Housing', icon: Home },
  { value: 'family-health', label: 'Family & Healthcare', icon: HeartPulse },
];

const courtTrackOptions: readonly TabOption<CourtTrack>[] = [
  { value: 'general', label: 'General Courts' },
  { value: 'administrative', label: 'Administrative Courts' },
];

const FUNDAMENTAL_LAWS = [
  {
    name: 'The Instrument of Government (Regeringsformen)',
    year: '1974',
    summary:
      'Core law of Swedish democracy. States that all public power comes from the people, outlines how parliament and government work, and guarantees fundamental rights and freedoms.',
  },
  {
    name: 'The Freedom of the Press Act (Tryckfrihetsförordningen)',
    year: '1766',
    summary:
      'World’s first freedom of the press law. Protects the right to publish information in print without censorship and gives everyone the right to inspect official government documents.',
  },
  {
    name: 'The Fundamental Law on Freedom of Expression (Yttrandefrihetsgrundlagen)',
    year: '1991',
    summary:
      'Extends press freedoms to modern media, including television, radio, film, and the internet.',
  },
  {
    name: 'The Act of Succession (Successionsordningen)',
    year: '1979 (equal rights)',
    summary:
      'Sets the rules for inheriting the Swedish throne. Male and female heirs have equal rights to become Head of State — a ceremonial role with no political power.',
  },
];

const DISCRIMINATION_GROUNDS = [
  'Sex',
  'Transgender identity or expression',
  'Ethnicity',
  'Religion or other belief',
  'Disability',
  'Sexual orientation',
  'Age',
];

const RIGHT_TRACKS: Record<
  RightTrack,
  {
    badge: string;
    title: string;
    summary: string;
    points: string[];
    watchOut: string;
    authorityLabel: string;
    authorityUrl: string;
  }
> = {
  workplace: {
    badge: 'Workplace & Labor Law',
    title: 'Strong employee protections & union bargaining',
    summary:
      'Swedish workplace rights are heavily shaped by both national law and collective bargaining agreements negotiated by labor unions.',
    points: [
      'Job security under the Employment Protection Act (LAS), covering hiring, notice periods, and termination.',
      'Annual leave with a legal minimum of 25 paid vacation days per year for full-time workers.',
      'Generous paid parental leave to care for young children.',
    ],
    watchOut:
      'If you join a labor union (fackförbund), you get free legal advice and representation in workplace disputes.',
    authorityLabel: 'Migrationsverket — Working in Sweden',
    authorityUrl: 'https://www.migrationsverket.se/en/you-want-to-apply/work.html',
  },
  consumer: {
    badge: 'Consumer Protection',
    title: 'Protection against faulty goods & unfair contracts',
    summary:
      'Whether you shop in a store or online, Swedish consumer laws give you clear dispute and return protections.',
    points: [
      '14-day right of withdrawal (ångerrätt) for most online purchases made within Sweden or the EU.',
      'Clear legal protection against defective goods and unfair contract terms.',
      'Unresolved disputes with a company can be submitted for free review to the National Board for Consumer Disputes (ARN).',
    ],
    watchOut:
      'Keep receipts, screenshots, and written communication with the seller before filing a case with ARN.',
    authorityLabel: 'ARN — Consumer Disputes Board',
    authorityUrl: 'https://www.arn.se/om-arn/english',
  },
  tenant: {
    badge: 'Tenant & Housing Rights',
    title: 'Security of tenure & regulated rental terms',
    summary:
      'Renting in Sweden is tightly regulated to protect tenants against sudden eviction and unfair rent terms.',
    points: [
      'Strong protection against sudden or unfair eviction (besittningsskydd) on standard leases.',
      'Rents are generally kept within reasonable limits through collective negotiation.',
      'Disputes with a landlord over rent or tenancy terms can be mediated or ruled on by the Rent Tribunal (Hyresnämnden).',
    ],
    watchOut:
      'Joining the Tenants’ Association (Hyresgästföreningen) provides legal support and advice for housing disputes.',
    authorityLabel: 'Hyresgästföreningen — Tenant Advice',
    authorityUrl: 'https://www.hyresgastforeningen.se/',
  },
  'family-health': {
    badge: 'Family, Children & Healthcare',
    title: 'Equal family law & capped healthcare costs',
    summary:
      'Swedish law protects equal rights regardless of gender, gives children independent legal protections, and ties public healthcare and social insurance to population registration.',
    points: [
      'UN Convention on the Rights of the Child is directly incorporated into Swedish law; corporal punishment was banned in 1979.',
      'Marriage (Äktenskap) and Cohabitation (Sambolagen) protect shared homes and equal rights for all couples regardless of gender.',
      'Once registered (folkbokförd), you get subsidized public healthcare with capped annual fees (högkostnadsskydd) and Försäkringskassan benefits (Sjukpenning, Föräldrapenning, Barnbidrag).',
    ],
    watchOut:
      'Unmarried couples moving in together should check Sambolagen rules—a prenuptial or cohabitation agreement clarifies property division.',
    authorityLabel: 'Försäkringskassan — Social Insurance',
    authorityUrl: 'https://www.forsakringskassan.se/english',
  },
};

const COURT_TRACKS: Record<
  CourtTrack,
  {
    title: string;
    scope: string;
    levels: { level: string; name: string; desc: string }[];
  }
> = {
  general: {
    title: 'General Courts',
    scope: 'Handle criminal cases and civil disputes between people or businesses.',
    levels: [
      {
        level: '1st Instance',
        name: 'District Courts (Tingsrätt)',
        desc: 'The first level where most criminal and civil cases begin.',
      },
      {
        level: '2nd Instance',
        name: 'Courts of Appeal (Hovrätt)',
        desc: 'Review decisions appealed from the District Courts.',
      },
      {
        level: 'Final Instance',
        name: 'Supreme Court (Högsta domstolen)',
        desc: 'Primarily takes cases that set a legal precedent.',
      },
    ],
  },
  administrative: {
    title: 'Administrative Courts',
    scope:
      'Handle disputes between individuals or businesses and government agencies (taxes, migration, social benefits).',
    levels: [
      {
        level: '1st Instance',
        name: 'Administrative Courts (Förvaltningsrätt)',
        desc: 'First level for appealing government agency decisions.',
      },
      {
        level: '2nd Instance',
        name: 'Administrative Courts of Appeal (Kammarrätt)',
        desc: 'Review appealed decisions from Administrative Courts.',
      },
      {
        level: 'Final Instance',
        name: 'Supreme Administrative Court (Högsta förvaltningsdomstolen)',
        desc: 'Final instance for precedent-setting administrative law cases.',
      },
    ],
  },
};

const WATCHDOGS = [
  {
    name: 'Parliamentary Ombudsmen (JO)',
    role: 'Investigates complaints about misconduct or unfair treatment by government agencies, courts, or civil servants.',
  },
  {
    name: 'Equality Ombudsman (DO)',
    role: 'Oversees compliance with the Discrimination Act and handles reports of discrimination.',
  },
  {
    name: 'Privacy Protection Authority (IMY)',
    role: 'Enforces GDPR and investigates personal data or privacy violations.',
  },
  {
    name: 'Consumer Disputes Board (ARN)',
    role: 'Offers free, out-of-court review of disputes between consumers and companies.',
  },
  {
    name: 'Rent Tribunal (Hyresnämnden)',
    role: 'Mediates and rules on disputes between tenants and landlords.',
  },
];

const FREE_ADVICE = [
  {
    title: 'Labor Unions (Fackförbund)',
    desc: 'Members get free legal advice and representation for workplace disputes.',
  },
  {
    title: 'Tenants’ Association (Hyresgästföreningen)',
    desc: 'Members receive legal support and advice for housing and landlord disputes.',
  },
  {
    title: 'Anti-Discrimination Bureaus (Antidiskrimineringsbyrån)',
    desc: 'Independent local offices offering free advice if you believe you faced discrimination.',
  },
  {
    title: 'Home Insurance (Hemförsäkring)',
    desc: 'Most policies include legal protection (rättsskydd) to help cover lawyer fees in civil disputes.',
  },
];

const EMERGENCY_NUMBERS = [
  {
    number: '112',
    service: 'Emergency Services',
    when: 'Immediate danger, crime in progress, fire, or medical emergency',
  },
  {
    number: '114 14',
    service: 'Non-Emergency Police',
    when: 'Reporting a non-urgent crime, leaving a tip, or asking for police advice',
  },
  {
    number: '1177',
    service: 'Healthcare Guide (Vårdguiden)',
    when: '24/7 medical advice from a nurse and help finding the right clinic',
  },
  {
    number: '116 006',
    service: 'Victim Support Sweden (Brottsofferjouren)',
    when: 'Free, confidential emotional support and guidance for crime victims',
  },
  {
    number: '116 111',
    service: 'BRIS (Children’s Rights Helpline)',
    when: 'Free, anonymous support for anyone under age 18',
  },
  {
    number: '020-50 50 50',
    service: 'Kvinnofridslinjen',
    when: '24/7 national helpline for women subjected to threats, violence, or abuse',
  },
];

const DUTIES_CHECKLIST: ChecklistItem[] = [
  {
    id: 'register-residence',
    label: 'Register your residence with Skatteverket',
    note: 'Required if you plan to live in Sweden for a year or more (Population Register / folkbokföring).',
  },
  {
    id: 'declare-taxes',
    label: 'Declare income and pay taxes',
    note: 'Residents and people working in Sweden are legally required to declare income and pay taxes.',
  },
  {
    id: 'compulsory-schooling',
    label: 'Ensure compulsory schooling for children',
    note: 'Children living in Sweden must attend school from the year they turn 6 through grade 9.',
  },
];

const GLOSSARY_TERMS: [string, string][] = [
  ['Grundlagar', 'Sweden’s four fundamental constitutional laws'],
  ['Offentlighetsprincipen', 'Principle of public access to official government documents'],
  ['Allemansrätten', 'Right of public access to roam freely in nature'],
  ['Diskrimineringslagen', 'Swedish Discrimination Act covering seven protected grounds'],
  ['LAS', 'Employment Protection Act regulating hiring, notice periods, and termination'],
  ['Ångerrätt', '14-day right of withdrawal for most online purchases in Sweden/EU'],
  ['Besittningsskydd', 'Tenant protection against sudden or unfair eviction'],
  ['Sambolagen', 'Cohabitees Act protecting shared homes for unmarried couples'],
  ['Målsägandebiträde', 'Free court-appointed legal counsel for victims of serious crimes'],
  ['Kontaktförbud', 'Restraining order issued through the police or prosecutor'],
  ['Brottsskadeersättning', 'Criminal injuries compensation via the Crime Victim Authority'],
  ['Rättshjälp / Rättsskydd', 'State-subsidized legal aid vs. legal protection in home insurance'],
  ['JO / DO / IMY / ARN', 'Key independent Swedish watchdog and dispute agencies'],
];

const FAQS = [
  {
    q: 'Do non-citizens have the same rights under Swedish law?',
    a: 'In most areas of daily life, yes. Fundamental protections—such as protection against discrimination, workplace rights, consumer rights, privacy under GDPR, and the right to a free interpreter—apply to everyone in Sweden regardless of citizenship. Certain rights, such as voting in national parliamentary elections, are reserved for Swedish citizens.',
  },
  {
    q: 'Is Sweden’s law different from EU law?',
    a: 'Sweden maintains its own national laws and constitution, but as an EU member state, EU regulations and directives also apply. When a national rule conflicts with EU law in an area covered by the EU, EU law generally takes priority.',
  },
  {
    q: 'What should I do if a Swedish government agency treats me unfairly?',
    a: 'You can usually appeal the agency’s decision to an Administrative Court (Förvaltningsrätt)—the decision letter will explain how and by when to appeal. If you believe an agency or official acted improperly or broke the law in how they handled your case, you can also file a complaint with the Parliamentary Ombudsmen (JO).',
  },
  {
    q: 'Can I camp anywhere in Sweden under Allemansrätten?',
    a: 'You can pitch a tent for a night or two on most uncultivated land without asking permission, as long as you stay out of sight of private homes, avoid damaging crops or nature, and take all your litter with you. Different rules apply in certain national parks and nature reserves, so always check local signs.',
  },
];

const OFFICIAL_LINKS = [
  {
    label: 'Visiting Sweden (Migration Agency)',
    href: 'https://www.migrationsverket.se/en/you-want-to-apply/visiting-sweden.html',
  },
  {
    label: 'Working in Sweden (Migration Agency)',
    href: 'https://www.migrationsverket.se/en/you-want-to-apply/work.html',
  },
  { label: 'Swedish Police', href: 'https://polisen.se/en' },
  {
    label: 'Swedish Social Insurance Agency',
    href: 'https://www.forsakringskassan.se/english',
  },
  { label: 'Equality Ombudsman (DO)', href: 'https://www.do.se/choose-language/english' },
  { label: 'Privacy Protection Authority (IMY)', href: 'https://www.imy.se/en' },
  { label: 'Consumer Disputes Board (ARN)', href: 'https://www.arn.se/om-arn/english' },
];

export function LawsAndRightsClient() {
  const [selectedRight, setSelectedRight] = useState<RightTrack>('workplace');
  const [selectedCourt, setSelectedCourt] = useState<CourtTrack>('general');
  const [glossaryQuery, setGlossaryQuery] = useState('');

  const activeRight = RIGHT_TRACKS[selectedRight];
  const activeCourt = COURT_TRACKS[selectedCourt];

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      ([term, def]) => term.toLowerCase().includes(q) || def.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel="Laws & rights"
        badgeIcon={<Landmark size={15} />}
        badgeText="Topic Guide · Laws & rights"
        title="Laws & rights in Sweden"
        description="A practical guide to Sweden’s constitution, core freedoms, Allemansrätten, everyday protections, courts, watchdog agencies, and emergency numbers."
      />

      <main className="max-w-6xl mx-auto px-5 py-14 space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
        >
          <ArrowLeft size={16} /> Back to home
        </Link>

        {/* Section 1: Four Fundamental Laws */}
        <CollapsibleSection
          eyebrow="Sweden's Constitution"
          title="1. The Four Fundamental Laws (Grundlagar)"
          summary="Regeringsformen, Tryckfrihetsförordningen, Yttrandefrihetsgrundlagen, and Successionsordningen."
          defaultOpen
        >
          <p className="text-sm text-slate-600 leading-relaxed mb-5">
            Instead of a single document, Sweden’s constitution is made up of four fundamental laws. They protect democracy and require two identical votes by the Swedish Parliament (Riksdag) with a general election in between to change.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {FUNDAMENTAL_LAWS.map((law) => (
              <div
                key={law.name}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 space-y-2"
              >
                <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-2.5 py-0.5 text-xs font-semibold">
                  {law.year}
                </span>
                <h3 className="font-bold text-base text-slate-900">{law.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{law.summary}</p>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        {/* Section 2: Core Freedoms & Allemansrätten */}
        <CollapsibleSection
          eyebrow="Human rights & nature"
          title="2. Core freedoms, privacy & Allemansrätten"
          summary="Expression, public document access, anti-discrimination, GDPR, EU law, and the right to roam."
        >
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-200 p-5 space-y-2">
              <h3 className="font-bold text-base">Freedom of Expression &amp; Assembly</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Right to express opinions, protest peacefully, practice religion, and join organizations without state censorship. <em>(Excludes defamation, threats, and hate speech.)</em>
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5 space-y-2">
              <h3 className="font-bold text-base">Access to Public Documents (Offentlighetsprincipen)</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Request official public documents from government agencies without sharing your name or explaining why.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5 space-y-3 md:col-span-2">
              <h3 className="font-bold text-base">Protection Against Discrimination (Diskrimineringslagen)</h3>
              <p className="text-sm text-slate-600">
                Illegal to discriminate at work, in schools, in housing, or for goods and services across seven protected grounds:
              </p>
              <div className="flex flex-wrap gap-2">
                {DISCRIMINATION_GROUNDS.map((g) => (
                  <span
                    key={g}
                    className="rounded-full bg-[#edf4fb] text-[#0b376c] border border-blue-100 px-3 py-1 text-xs font-semibold"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5 space-y-2">
              <h3 className="font-bold text-base">Privacy &amp; Data Protection (GDPR)</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Organizations must minimize data collection, keep it secure, explain how it is used, and honor requests to review or correct your data.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5 space-y-2">
              <h3 className="font-bold text-base">EU Law &amp; European Convention on Human Rights</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                EU law generally takes precedence where it overlaps with national law, and the European Convention on Human Rights carries constitutional weight.
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-[#edf4fb] border border-blue-100 p-5 flex items-start gap-4">
            <span className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 grid place-items-center shrink-0">
              <TreePine size={20} />
            </span>
            <div className="space-y-1">
              <h3 className="font-bold text-base text-slate-900">
                The Right of Public Access (Allemansrätten)
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Walk, cycle, ski, camp briefly (1–2 nights), and pick wild berries, mushrooms, and non-protected flowers even on private land. Rule of thumb: <strong>&ldquo;Don&apos;t disturb, don&apos;t destroy.&rdquo;</strong>
              </p>
            </div>
          </div>
        </CollapsibleSection>

        {/* Section 3: Interactive Everyday Practical Rights */}
        <CollapsibleSection
          eyebrow="Daily life"
          title="3. Compare everyday practical rights"
          summary="Workplace, consumer, tenant & housing, and family or healthcare protections."
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-slate-100">
            <p className="text-sm text-slate-600">Select an area of everyday life:</p>
            <TabSwitcher
              ariaLabel="Everyday practical rights"
              variant="pill"
              options={rightTrackOptions}
              value={selectedRight}
              onChange={setSelectedRight}
              className="self-start"
            />
          </div>

          <div className="mt-7 grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-4">
              <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
                {activeRight.badge}
              </span>
              <h3 className="text-xl font-bold">{activeRight.title}</h3>
              <p className="text-slate-600 leading-relaxed">{activeRight.summary}</p>
              <ul className="space-y-3 pt-2">
                {activeRight.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-slate-700">
                    <FileCheck2 size={17} className="text-blue-700 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#edf4fb] rounded-2xl p-6 border border-blue-100 space-y-4">
              <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
                <Landmark size={18} /> Official Guidance &amp; Tip
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{activeRight.watchOut}</p>
              <a
                href={activeRight.authorityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:underline"
              >
                {activeRight.authorityLabel} <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </CollapsibleSection>

        {/* Section 4: Crime Victim Rights & Legal Duties */}
        <CollapsibleSection
          eyebrow="Protections & responsibilities"
          title="4. Victim rights & core legal duties"
          summary="Support for victims of crime and basic responsibilities for residents."
        >
          <div className="grid lg:grid-cols-2 gap-6 items-start">
            <div className="rounded-2xl border border-slate-200 p-5 space-y-3">
              <div className="flex items-center gap-2 text-rose-700 font-bold text-sm">
                <AlertTriangle size={18} /> Rights as a Victim of Crime
              </div>
              <ul className="space-y-2.5 text-sm text-slate-600 list-disc pl-5 leading-relaxed">
                <li><strong>Free Legal Counsel (Målsägandebiträde):</strong> Court-appointed lawyer at no cost for serious crimes.</li>
                <li><strong>Support Person:</strong> Bring a trusted friend, family member, or support worker to interviews and hearings.</li>
                <li><strong>Protection Measures:</strong> Apply for a restraining order (kontaktförbud) via police or prosecutor.</li>
                <li><strong>Compensation:</strong> Damages from the offender or criminal injuries compensation (brottsskadeersättning).</li>
              </ul>
            </div>

            <div>
              <ProgressChecklist
                eyebrow="Responsibilities"
                heading="Basic legal duties checklist"
                subtitle="Track residency registration, tax declarations, and compulsory schooling."
                storageKey="laws-and-rights-duties-checklist"
                items={DUTIES_CHECKLIST}
              />
            </div>
          </div>
        </CollapsibleSection>

        {/* Section 5: Court System & Free Legal Aid */}
        <CollapsibleSection
          eyebrow="Justice system"
          title="5. How Swedish courts & legal aid work"
          summary="General vs. Administrative court tracks, free interpreters, legal aid, and watchdogs."
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-2 font-semibold text-sm text-slate-700">
              <Scale size={18} className="text-[#1558a6]" /> Choose a court track:
            </div>
            <TabSwitcher
              ariaLabel="Swedish court tracks"
              variant="pill"
              options={courtTrackOptions}
              value={selectedCourt}
              onChange={setSelectedCourt}
              className="self-start"
            />
          </div>

          <div className="mt-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong className="text-slate-900">{activeCourt.title}:</strong> {activeCourt.scope}
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {activeCourt.levels.map((lvl) => (
                <div
                  key={lvl.name}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 space-y-1.5"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                    {lvl.level}
                  </span>
                  <div className="font-bold text-sm text-slate-900">{lvl.name}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{lvl.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100 space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>Free Interpreters &amp; Legal Aid:</strong> You have the right to a free interpreter in court and when dealing with Swedish government authorities. For serious disputes, you may qualify for state-subsidized legal aid (<em>rättshjälp</em>), depending on income and whether your home insurance covers legal protection (<em>rättsskydd</em>).
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {FREE_ADVICE.map((item) => (
                <div key={item.title} className="rounded-xl border border-slate-200 p-4 bg-white">
                  <div className="font-bold text-xs text-[#0b376c]">{item.title}</div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100 space-y-3">
            <h3 className="font-bold text-sm text-slate-900">Key Watchdog Agencies</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {WATCHDOGS.map((w) => (
                <div key={w.name} className="rounded-xl border border-slate-200 p-4 bg-[#f8fafc]">
                  <div className="font-bold text-xs text-[#0b376c]">{w.name}</div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{w.role}</p>
                </div>
              ))}
            </div>
          </div>
        </CollapsibleSection>

        {/* Section 6: Emergency Numbers */}
        <CollapsibleSection
          eyebrow="Helplines"
          title="6. Emergency & support numbers"
          summary="112, 114 14, 1177, 116 006, 116 111, and Kvinnofridslinjen."
        >
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Number</th>
                  <th className="px-4 py-3 font-semibold">Service</th>
                  <th className="px-4 py-3 font-semibold">When to Call</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {EMERGENCY_NUMBERS.map((row) => (
                  <tr key={row.number}>
                    <td className="px-4 py-3 font-bold text-[#0b376c] whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <Phone size={13} className="text-rose-600" />
                        {row.number}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-900">{row.service}</td>
                    <td className="px-4 py-3 text-slate-600">{row.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CollapsibleSection>

        {/* Section 7: FAQ & Searchable Glossary */}
        <CollapsibleSection
          eyebrow="Reference"
          title="7. FAQ & key Swedish legal terms"
          summary="Common questions and a searchable glossary of terms like Grundlagar and Allemansrätten."
        >
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              {FAQS.map((item) => (
                <div key={item.q} className="rounded-2xl border border-slate-200 p-5 space-y-1.5">
                  <div className="flex items-start gap-2 font-bold text-sm text-slate-900">
                    <HelpCircle size={16} className="text-blue-700 shrink-0 mt-0.5" />
                    <span>{item.q}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">{item.a}</p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <h3 className="font-bold text-sm text-slate-900 inline-flex items-center gap-2">
                  <BookOpen size={16} className="text-blue-700" /> Swedish Legal Glossary
                </h3>
                <div className="relative sm:w-64">
                  <Search size={14} className="text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={glossaryQuery}
                    onChange={(e) => setGlossaryQuery(e.target.value)}
                    placeholder="Filter terms..."
                    className="w-full rounded-full border border-slate-200 bg-white pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-blue-400"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {filteredGlossary.map(([term, def]) => (
                  <div
                    key={term}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3"
                  >
                    <div className="font-bold text-xs text-[#0b376c]">{term}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{def}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CollapsibleSection>

        {/* Official Links & Disclaimer */}
        <div className="grid md:grid-cols-3 gap-5 pt-2">
          <div className="md:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <h2 className="font-bold text-base text-slate-900">Useful Official Links</h2>
            <ul className="grid sm:grid-cols-2 gap-2.5 text-sm">
              {OFFICIAL_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-blue-700 hover:underline font-medium"
                  >
                    <span>{link.label}</span>
                    <ExternalLink size={13} className="shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 flex items-start gap-3 text-xs text-slate-600 leading-relaxed">
            <ShieldCheck className="text-blue-700 shrink-0 mt-0.5" size={18} />
            <p>
              <strong>Quick note on accuracy:</strong> This page is a general guide to Swedish law and everyday rights—it is not formal legal advice. Consult{' '}
              <a
                href="https://www.riksdagen.se"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-blue-700"
              >
                riksdagen.se
              </a>
              ,{' '}
              <a
                href="https://www.government.se"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-blue-700"
              >
                government.se
              </a>
              , or a licensed Swedish lawyer (advokat) for official laws or legal advice.
            </p>
          </div>
        </div>
      </main>

      <TopicPageFooter variant="subpage" />
    </div>
  );
}
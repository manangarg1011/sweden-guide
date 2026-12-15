'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  Home,
  Image as ImageIcon,
  KeyRound,
  Landmark,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import TopicHero from '@/components/TopicHero';
import StageTimeline, { type TimelinePhase } from '@/components/StageTimeline';
import ProgressChecklist, { type ChecklistItem } from '@/components/ProgressChecklist';
import TopicPageFooter from '@/components/TopicPageFooter';

type Track = 'first-hand' | 'second-hand' | 'room-student' | 'bostadsratt-house';
type HouseholdScenario = 'student' | 'worker' | 'couple-sambo' | 'family';

interface PlatformLink {
  name: string;
  url: string;
  tag: string;
  note: string;
}

const tracks: Record<
  Track,
  {
    badge: string;
    title: string;
    summary: string;
    points: string[];
    platformsHint: string;
    watchOut: string;
    authorityLabel: string;
    authorityUrl: string;
  }
> = {
  'first-hand': {
    badge: 'First-hand lease (Förstahandskontrakt)',
    title: 'Direct contract with a landlord or housing company',
    summary:
      'Offers strong tenant protections and long-term stability, though popular areas often require years of queue points (köpoäng) or meeting specific income and selection rules.',
    points: [
      'Register early on platforms like HomeQ, Boplats Väst, or Bostadsförmedlingen Stockholm—even before arriving in Sweden.',
      'Check how each landlord selects tenants (queue points, application date, income, or random selection) and whether points reset after signing.',
      'Review rent inclusions (heating, water, electricity, internet), notice periods, and move-in condition notes before signing.',
    ],
    platformsHint: 'Key platforms: HomeQ, Boplats Väst, Bostadsförmedlingen Stockholm, and municipal/private landlords.',
    watchOut:
      'Queue times vary sharply by city and district; combine housing queues with second-hand or private options while building points.',
    authorityLabel: 'HomeQ — How applying works',
    authorityUrl: 'https://help.homeq.se/en/articles/92983-how-do-i-apply-for-apartments-and-how-does-the-process-work',
  },
  'second-hand': {
    badge: 'Second-hand sublease (Andrahandsuthyrning)',
    title: 'Renting an apartment from a current tenant or owner',
    summary:
      'Often the fastest way for newcomers to get started without years of queue points, provided the sublease has written approval and clear contract terms.',
    points: [
      'Confirm written permission from the property owner or housing association (BRF), or approval from the Rent Tribunal (Hyresnämnden) where required.',
      'Put start/end dates, rent breakdown, furnishings/inventory, notice period, and deposit refund rules in writing.',
      'Verify the property and landlord before sending any money—never transfer a deposit before viewing and confirming ownership/permission.',
    ],
    platformsHint: 'Common channels: Qasa, Samtrygg, BostadsPortal, HousingAnywhere, and verified landlord listings.',
    watchOut:
      'Rules on rent limits, notice periods, and tenure security differ between rental flats, bostadsrätter, and private homes (including July 2026 private rental updates).',
    authorityLabel: 'Hyresgästföreningen — Tenant advice',
    authorityUrl: 'https://www.hyresgastforeningen.se/',
  },
  'room-student': {
    badge: 'Lodger (Inneboende) & Student housing (Studentbostad)',
    title: 'Shared rooms, student accommodation, or temporary stays',
    summary:
      'Practical options when moving solo, starting university studies, or bridging your first weeks while searching for a permanent home.',
    points: [
      'Inneboende: you rent a private bedroom while sharing kitchen, bathroom, and common spaces with a resident owner or main tenant—always get a written agreement.',
      'Studentbostad: register with university student housing providers (such as SGS Studentbostäder or Chalmers Studentbostäder in Gothenburg) and check study-credit rules.',
      'Temporary stays (aparthotels, hostels, serviced apartments, or short-term contracts) give you a base for viewings upon arrival.',
    ],
    platformsHint: 'Check SGS Studentbostäder, Chalmers Studentbostäder, university housing pages, and Qasa.',
    watchOut:
      'Student accommodation usually requires an active study load, and studios or student rooms often have strict occupancy limits.',
    authorityLabel: 'University of Gothenburg — Student housing',
    authorityUrl: 'https://www.gu.se/en/welcome-services/academic-housing/student-housing',
  },
  'bostadsratt-house': {
    badge: 'Bostadsrätt & Houses (Villa / Radhus)',
    title: 'Association apartments and single-family or terraced houses',
    summary:
      'Bostadsrätt means owning the right to live in an apartment through a housing association (BRF), while houses (villa, radhus, parhus) can be bought or rented.',
    points: [
      'For a bostadsrätt, review the BRF’s annual report (årsredovisning), monthly fee (avgift), debt levels, and association membership approval.',
      'For houses, budget beyond base rent or mortgage for heating, electricity consumption, water/sewage, waste collection, snow clearing, and garden care.',
      'Arrange home insurance (hemförsäkring, plus bostadsrättstillägg where applicable) before move-in.',
    ],
    platformsHint: 'Review association documents, municipal utility rules, and official rental/housing law guidance.',
    watchOut:
      'A rented or purchased house can seem cheaper upfront yet carry higher seasonal running costs; confirm subletting or BRF rules before committing.',
    authorityLabel: 'Hyresnämnden — Rent Tribunal & housing rules',
    authorityUrl: 'https://www.domstol.se/amnen/hyra-bostadsratt-och-arrende/',
  },
};

const householdScenarios: Record<
  HouseholdScenario,
  {
    label: string;
    title: string;
    summary: string;
    highlights: string[];
    tip: string;
  }
> = {
  student: {
    label: 'Students',
    title: 'Moving to Sweden for university studies',
    summary:
      'Start searching as soon as you receive your university admission letter—student queues and corridor rooms fill quickly before term starts.',
    highlights: [
      'Register in student queues such as SGS Studentbostäder (free queue, 1 point/day) and Chalmers Studentbostäder in Gothenburg, or your university’s local housing office.',
      'Compare corridor rooms, shared kitchens, studio apartments, and couple/family student flats where available.',
      'Check minimum university credit/study-load rules—stopping your studies can end student housing eligibility.',
    ],
    tip: 'If student housing isn’t ready for week one, book temporary accommodation or look for an inneboende room while you collect points.',
  },
  worker: {
    label: 'Professionals',
    title: 'Relocating for work or a job offer',
    summary:
      'An employment contract and payslips strengthen your profile with private landlords, even while you are waiting for your personnummer.',
    highlights: [
      'Ask your employer whether they offer relocation support, corporate housing, or temporary furnished accommodation for your first months.',
      'Combine first-hand queue registrations (HomeQ, Boplats Väst) with second-hand rentals (Qasa, Samtrygg) and direct private landlord applications.',
      'If you don’t have a personnummer or BankID yet, ask landlords whether a passport, coordination number (samordningsnummer), and employment contract are accepted.',
    ],
    tip: 'A furnished second-hand contract or korttidskontrakt is often the smoothest first step while you settle into your role.',
  },
  'couple-sambo': {
    label: 'Couples & Sambo',
    title: 'Moving together as spouses or cohabiting partners',
    summary:
      'Two-room (2 rok) and three-room (3 rok) apartments are standard for couples, and Swedish law has specific rules for unmarried partners living together (sambo).',
    highlights: [
      'Understand Swedish room counts: 1 rok is a studio (1 room + kitchen), 2 rok is 1 bedroom + living room + kitchen, and 3 rok is 2 bedrooms + living room + kitchen.',
      'Check whether you can apply jointly so landlords consider combined household income, and ask how both names are listed on the contract.',
      'Under the Cohabitees Act (Sambolagen), a home acquired for joint use can be subject to division rules if you separate—clarify contract obligations before signing.',
    ],
    tip: 'Do not assume one partner can automatically remove their name from a joint lease later—check notice and transfer terms upfront.',
  },
  family: {
    label: 'Families',
    title: 'Relocating with children or joining family',
    summary:
      'Finding a family-sized apartment from abroad takes planning; looking beyond central districts often gives much more space for your budget.',
    highlights: [
      'Expand your search to nearby commuter municipalities and suburbs (for example Mölndal, Partille, and Kungälv around Gothenburg) with strong public transport.',
      'Check proximity to schools, preschools (förskola), playgrounds, grocery stores, and healthcare clinics alongside municipal school application rules.',
      'If applying for a residence permit through family ties, verify Migrationsverket’s current maintenance and housing space requirements.',
    ],
    tip: 'Arrange temporary family accommodation before arrival so you can attend viewings in person and check occupancy limits on every listing.',
  },
};

const firstHandPlatforms: PlatformLink[] = [
  {
    name: 'HomeQ',
    url: 'https://www.homeq.se/',
    tag: 'National · Free queue',
    note: 'Collect queue points and apply to private landlords; apartments allocate via points, application date, or random selection.',
  },
  {
    name: 'Boplats Väst',
    url: 'https://boplats.se/',
    tag: 'Gothenburg region · Annual fee',
    note: 'Municipal housing agency for Gothenburg and nearby areas; register early to start accumulating queue days.',
  },
  {
    name: 'Bostadsförmedlingen Stockholm',
    url: 'https://bostad.stockholm.se/',
    tag: 'Stockholm · Annual fee',
    note: 'Official Stockholm housing agency allocating municipal and private rentals by queue time.',
  },
  {
    name: 'SGS Studentbostäder',
    url: 'https://sgs.se/en/search-for-accommodation',
    tag: 'Gothenburg students · Free queue',
    note: 'Major student housing provider offering rooms and apartments with 1 queue point per day for eligible students.',
  },
  {
    name: 'Chalmers Studentbostäder',
    url: 'https://www.chalmersstudentbostader.se/en/',
    tag: 'Chalmers / GU students',
    note: 'Student accommodation in Gothenburg for eligible Chalmers and University of Gothenburg students.',
  },
];

const secondHandPlatforms: PlatformLink[] = [
  {
    name: 'Qasa',
    url: 'https://qasa.se/en',
    tag: 'Second-hand & HomeQ partner',
    note: 'Popular platform for furnished/unfurnished second-hand homes and rooms, plus selected first-hand listings.',
  },
  {
    name: 'Samtrygg',
    url: 'https://www.samtrygg.se/',
    tag: 'Private rental marketplace',
    note: 'Second-hand homes across Sweden; check current service fees, payment handling, and rental protection terms.',
  },
  {
    name: 'BostadsPortal',
    url: 'https://www.bostadsportal.se/',
    tag: 'Private landlord listings',
    note: 'Rental advertisement portal; check which contact features require a paid subscription before signing up.',
  },
  {
    name: 'HousingAnywhere',
    url: 'https://housinganywhere.com/',
    tag: 'International relocations',
    note: 'Helpful when booking furnished temporary or medium-term accommodation from abroad.',
  },
];

const timelinePhases: TimelinePhase[] = [
  {
    phase: 'Before Arrival',
    title: 'Queues, Documents & Temporary Base',
    items: [
      'Join HomeQ, Boplats Väst, or Bostadsförmedlingen Stockholm early to build queue points.',
      'Prepare ID/passport, employment contract or admission letter, payslips, and bank statements.',
      'Book temporary accommodation if moving with family or arriving without a signed lease.',
    ],
  },
  {
    phase: 'First 2–4 Weeks',
    title: 'Search, Viewings & Written Contract',
    items: [
      'Search across platforms, direct landlords (e.g., Poseidon, Wallenstam, Willhem, Familjebostäder), and nearby suburbs.',
      'Attend an in-person or reliable live video viewing and confirm landlord/BRF permission to sublet.',
      'Sign a clear written agreement stating rent, included utilities, deposit refund rules, and notice period.',
    ],
  },
  {
    phase: 'First 1–3 Months',
    title: 'Insurance, Utilities & Folkbokföring',
    items: [
      'Set up home insurance (hemförsäkring), electricity (elnätsavtal + elhandelsavtal), and broadband if separate.',
      'Take timestamped move-in photos and register your address (folkbokföring) with Skatteverket.',
      'Put your name on the door/mailbox (or c/o) and learn building routines for tvättstuga and waste sorting.',
    ],
  },
];

const housingChecklist: ChecklistItem[] = [
  {
    id: 'queues',
    label: 'Join relevant housing queues early (HomeQ, Boplats Väst, Stockholm)',
    note: 'Start immediately even if you rent second-hand first; rules and fees vary by provider.',
  },
  {
    id: 'identity-docs',
    label: 'Confirm landlord identity and written sublet permission',
    note: 'For second-hand flats, ask for owner, BRF, or Hyresnämnden approval before signing.',
  },
  {
    id: 'viewing-contract',
    label: 'View the apartment and verify rent, utilities, deposit, and notice period in writing',
    note: 'Never pay a deposit before viewing the property and verifying the agreement.',
  },
  {
    id: 'insurance-photos',
    label: 'Arrange hemförsäkring and take timestamped move-in photos',
    note: 'Protects your belongings and documents existing wear before move-in day.',
  },
  {
    id: 'skatteverket-name',
    label: 'Register folkbokföring with Skatteverket and label your mailbox/door',
    note: 'Register where you actually live and ensure your name (or c/o) is visible for mail.',
  },
];

const scamRedFlags = [
  'Landlord claims to be abroad and cannot show the flat, yet asks for a transfer to reserve it.',
  'Rent is unrealistically cheap for a popular neighbourhood or demands upfront payment before viewing and signing.',
  'Subletter cannot show written owner/BRF permission or asks for payment via anonymous channels.',
];

const glossaryTerms: [string, string][] = [
  ['Förstahand / Andrahand', 'First-hand contract vs. second-hand sublease'],
  ['Inneboende', 'Lodger renting a bedroom while the resident owner/tenant lives there'],
  ['Bostadsrätt', 'Apartment owned via membership in a housing association (BRF)'],
  ['1 rok / 2 rok / 3 rok', '1, 2, or 3 rooms plus kitchen (living room counts as a room)'],
  ['Köpoäng / Kötid', 'Queue points / accumulated waiting time in a housing queue'],
  ['Uppsägningstid', 'Notice period required to end a rental contract'],
  ['Hemförsäkring', 'Home insurance covering belongings, liability, and legal protection'],
  ['Folkbokföring', 'Population & residential address registration with Skatteverket'],
  ['Tvättstuga', 'Shared apartment laundry room booked by time slot'],
  ['Bostadsbidrag', 'Means-tested housing allowance from Försäkringskassan'],
];

export default function HousingPage() {
  const [selectedTrack, setSelectedTrack] = useState<Track>('first-hand');
  const [selectedHousehold, setSelectedHousehold] = useState<HouseholdScenario>('worker');

  const active = tracks[selectedTrack];
  const activeHousehold = householdScenarios[selectedHousehold];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel="Housing"
        badgeIcon={<Home size={15} />}
        badgeText="Topic Guide · Housing"
        title="Finding a home in Sweden"
        description="A complete newcomer guide to housing models, queues, platforms, household setups, contracts, scams, and move-in essentials in Sweden."
      />

      <main className="max-w-6xl mx-auto px-5 py-14 space-y-16">
        {/* 1. Interactive Housing Pathway Selector */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 md:p-10 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <p className="text-blue-700 font-semibold text-xs uppercase tracking-widest mb-1">
                Housing models
              </p>
              <h2 className="text-2xl font-bold text-slate-900">
                1. Compare how housing works in Sweden
              </h2>
            </div>
            <div className="inline-flex flex-wrap rounded-xl bg-slate-100 p-1 self-start">
              {(
                [
                  ['first-hand', 'First-hand'],
                  ['second-hand', 'Second-hand'],
                  ['room-student', 'Room & Student'],
                  ['bostadsratt-house', 'Bostadsrätt & House'],
                ] as [Track, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedTrack(key)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition ${
                    selectedTrack === key
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 grid place-items-center shrink-0">
                  {selectedTrack === 'bostadsratt-house' ? (
                    <Building2 size={20} />
                  ) : (
                    <KeyRound size={20} />
                  )}
                </span>
                <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
                  {active.badge}
                </span>
              </div>
              <h3 className="text-xl font-bold">{active.title}</h3>
              <p className="text-slate-600 leading-relaxed">{active.summary}</p>
              <ul className="space-y-3 pt-2">
                {active.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-slate-700">
                    <FileCheck2 size={17} className="text-blue-700 flex-shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-slate-500 pt-1">{active.platformsHint}</p>
            </div>

            <div className="space-y-4">
              <div className="bg-[#edf4fb] rounded-2xl p-6 border border-blue-100 space-y-4">
                <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
                  <Landmark size={18} /> Official Guidance &amp; Watch-Out
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{active.watchOut}</p>
                <a
                  href={active.authorityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:underline"
                >
                  {active.authorityLabel} <ExternalLink size={15} />
                </a>
              </div>

              {/* Photo Placeholder for upcoming images */}
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                  <ImageIcon size={15} className="text-blue-700" /> Photo slot ready
                </div>
                <p className="text-xs text-slate-500">
                  Drop your selected image here once you share your photos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Where to Search: Queues & Rental Platforms */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 md:p-10 shadow-sm space-y-8">
          <div className="pb-6 border-b border-slate-100">
            <p className="text-blue-700 font-semibold text-xs uppercase tracking-widest mb-1">
              Queues &amp; Platforms
            </p>
            <h2 className="text-2xl font-bold text-slate-900">
              2. Where to find rental apartments in Sweden
            </h2>
            <p className="text-sm text-slate-600 mt-1.5 max-w-3xl">
              There is no single national rental portal in Sweden. Register across multiple queues and platforms early—1 year in a daily queue typically equals ~365 queue points.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900">
                First-hand &amp; student housing queues
              </h3>
              <div className="space-y-3">
                {firstHandPlatforms.map((site) => (
                  <a
                    key={site.name}
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-2xl border border-slate-200 p-4 hover:border-blue-300 hover:bg-blue-50/30 transition group"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900 group-hover:text-blue-700 inline-flex items-center gap-1.5">
                        {site.name} <ExternalLink size={14} />
                      </span>
                      <span className="text-[11px] font-semibold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full">
                        {site.tag}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{site.note}</p>
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900">
                Second-hand &amp; private rental platforms
              </h3>
              <div className="space-y-3">
                {secondHandPlatforms.map((site) => (
                  <a
                    key={site.name}
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-2xl border border-slate-200 p-4 hover:border-blue-300 hover:bg-blue-50/30 transition group"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900 group-hover:text-blue-700 inline-flex items-center gap-1.5">
                        {site.name} <ExternalLink size={14} />
                      </span>
                      <span className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full">
                        {site.tag}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{site.note}</p>
                  </a>
                ))}
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600 leading-relaxed">
                <strong className="text-slate-800">Direct Gothenburg landlords:</strong> Also check property owners directly, including Poseidon, Bostadsbolaget, Familjebostäder, Wallenstam, Willhem, Ivar Kjellberg, and HSB Göteborg.
              </div>
            </div>
          </div>
        </section>

        {/* 3. Household Scenarios */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 md:p-10 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <p className="text-blue-700 font-semibold text-xs uppercase tracking-widest mb-1">
                Tailored guidance
              </p>
              <h2 className="text-2xl font-bold text-slate-900">
                3. Renting as a student, worker, couple or family
              </h2>
            </div>
            <div className="inline-flex flex-wrap rounded-xl bg-slate-100 p-1 self-start">
              {(
                [
                  ['student', 'Students'],
                  ['worker', 'Professionals'],
                  ['couple-sambo', 'Couples & Sambo'],
                  ['family', 'Families'],
                ] as [HouseholdScenario, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedHousehold(key)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition ${
                    selectedHousehold === key
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 grid place-items-center shrink-0">
                  {selectedHousehold === 'student' && <GraduationCap size={20} />}
                  {selectedHousehold === 'worker' && <Briefcase size={20} />}
                  {selectedHousehold === 'couple-sambo' && <HeartHandshake size={20} />}
                  {selectedHousehold === 'family' && <Users size={20} />}
                </span>
                <h3 className="text-xl font-bold">{activeHousehold.title}</h3>
              </div>
              <p className="text-slate-600 leading-relaxed">{activeHousehold.summary}</p>
              <ul className="space-y-3 pt-1">
                {activeHousehold.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                    <FileCheck2 size={17} className="text-blue-700 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#edf4fb] rounded-2xl p-6 border border-blue-100 space-y-3">
              <div className="text-blue-800 font-bold text-sm">Practical Strategy</div>
              <p className="text-xs text-slate-700 leading-relaxed">{activeHousehold.tip}</p>
              {selectedHousehold === 'family' && (
                <a
                  href="https://www.migrationsverket.se/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:underline pt-1"
                >
                  Migrationsverket — Family maintenance rules <ExternalLink size={13} />
                </a>
              )}
            </div>
          </div>
        </section>

        {/* 4. Housing Timeline */}
        <StageTimeline
          eyebrow="Step-by-step plan"
          heading="4. Typical housing timeline"
          subtitle="What to prioritize before you arrive, during your first month of viewings, and right after signing."
          phases={timelinePhases}
        />

        {/* 5. Scam Protection & Key Terms */}
        <section className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="bg-white rounded-3xl border border-amber-200 p-7 md:p-10 shadow-sm space-y-6">
            <div className="pb-6 border-b border-slate-100">
              <p className="text-amber-700 font-semibold text-xs uppercase tracking-widest mb-1">
                Stay safe
              </p>
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
                <AlertTriangle size={22} className="text-amber-600 shrink-0" />
                <span>5. Watch out for common rental scams</span>
              </h2>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Newcomers in a hurry are frequent targets. Request ID, verify ownership or sublet permission, and never pay in advance before viewing and signing a contract.
            </p>
            <ul className="space-y-3 text-sm text-slate-700">
              {scamRedFlags.map((flag) => (
                <li key={flag} className="flex items-start gap-2.5">
                  <ShieldCheck size={17} className="text-amber-700 shrink-0 mt-0.5" />
                  <span>{flag}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold text-blue-700">
              <a
                href="https://polisen.se/en/victims-of-crime/protect-yourself-against-crime/fraud/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                Swedish Police — Fraud advice <ExternalLink size={13} />
              </a>
              <a
                href="https://www.hyresgastforeningen.se/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                Hyresgästföreningen <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-7 md:p-10 shadow-sm space-y-6">
            <div className="pb-6 border-b border-slate-100">
              <p className="text-blue-700 font-semibold text-xs uppercase tracking-widest mb-1">
                Vocabulary
              </p>
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
                <BookOpen size={22} className="text-blue-700 shrink-0" />
                <span>Quick Swedish housing glossary</span>
              </h2>
            </div>

            <dl className="grid sm:grid-cols-2 gap-x-5 gap-y-3.5 text-xs">
              {glossaryTerms.map(([term, meaning]) => (
                <div key={term} className="border-b border-slate-100 pb-2.5">
                  <dt className="font-bold text-slate-800">{term}</dt>
                  <dd className="text-slate-600 mt-0.5">{meaning}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 6. Interactive Housing Checklist + Side Cards */}
        <section className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-200 p-7 md:p-10 shadow-sm space-y-6">
            <div className="pb-6 border-b border-slate-100">
              <p className="text-blue-700 font-semibold text-xs uppercase tracking-widest mb-1">
                Action plan
              </p>
              <h2 className="text-2xl font-bold text-slate-900">
                6. Housing &amp; move-in checklist
              </h2>
              <p className="text-sm text-slate-600 mt-1.5">
                Track key steps before signing a lease or settling in.
              </p>
            </div>

            <ProgressChecklist
              heading=""
              subtitle=""
              items={housingChecklist}
              defaultCheckedIds={['queues']}
            />
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#102b4c] text-white rounded-3xl p-7 md:p-9 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#f7ce55]">
                <Sparkles size={15} /> Good to know
              </div>
              <h3 className="text-xl font-bold">Verify utilities, support &amp; mailbox details</h3>
              <p className="text-sm text-blue-100 leading-relaxed">
                Check what is included in your rent (heating, water, electricity, internet) and register your address with{' '}
                <a
                  href="https://www.skatteverket.se/servicelankar/otherlanguages/inenglishengelska/individualsandemployees/movingtosweden.4.7be5268414bea064694c40c.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-white hover:text-[#f7ce55]"
                >
                  Skatteverket
                </a>
                . Low-income households or families can also check housing allowance (bostadsbidrag) rules via{' '}
                <a
                  href="https://www.forsakringskassan.se/english"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-white hover:text-[#f7ce55]"
                >
                  Försäkringskassan
                </a>
                .
              </p>
              <p className="text-xs text-blue-200">
                Editorial check: reviewed against official information as of 15 December 2026 (including July 2026 private rental rules).
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 p-7 md:p-9 space-y-4">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <Home size={18} className="text-blue-700" /> Preparing your move?
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Review permits, civil documents, and pre-departure steps in the Before you move guide.
              </p>
              <Link
                href="/topics/before-you-move"
                className="inline-flex items-center gap-2 bg-[#1558a6] text-white rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-blue-800 transition"
              >
                Review Before you move <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <TopicPageFooter />
    </div>
  );
}
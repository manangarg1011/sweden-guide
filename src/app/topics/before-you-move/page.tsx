'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Briefcase,
  Building2,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  Home,
  KeyRound,
  Landmark,
  Search,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import TopicHero from '@/components/TopicHero';
import StageTimeline, { type TimelinePhase } from '@/components/StageTimeline';
import ProgressChecklist, { type ChecklistItem } from '@/components/ProgressChecklist';
import TopicPageFooter from '@/components/TopicPageFooter';
import CollapsibleSection from '@/components/CollapsibleSection';

type Track = 'first-hand' | 'second-hand' | 'room-student' | 'bostadsratt-house';
type HouseholdScenario = 'student' | 'worker' | 'couple-sambo' | 'family';

interface PlatformLink {
  name: string;
  url: string;
  tag: string;
  note: string;
  imageSrc?: string;
  imageAlt?: string;
}

interface EnlargedImage {
  src: string;
  alt: string;
  caption: string;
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
    imageSrc: string;
    imageAlt: string;
    imageCaption: string;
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
    platformsHint:
      'Key platforms: HomeQ, Boplats Väst, Bostadsförmedlingen Stockholm, and municipal/private landlords.',
    watchOut:
      'Queue times vary sharply by city and district; combine housing queues with second-hand or private options while building points.',
    authorityLabel: 'HomeQ — How applying works',
    authorityUrl:
      'https://help.homeq.se/en/articles/92983-how-do-i-apply-for-apartments-and-how-does-the-process-work',
    imageSrc: '/images/housing/first-hand.jpg',
    imageAlt: 'Bright unfurnished apartment room in Sweden with wooden floors and large windows',
    imageCaption: 'First-hand apartment example',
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
    platformsHint:
      'Common channels: Qasa, Samtrygg, BostadsPortal, HousingAnywhere, and verified landlord listings.',
    watchOut:
      'Rules on rent limits, notice periods, and tenure security differ between rental flats, bostadsrätter, and private homes (including July 2026 private rental updates).',
    authorityLabel: 'Hyresgästföreningen — Tenant advice',
    authorityUrl: 'https://www.hyresgastforeningen.se/',
    imageSrc: '/images/housing/second-hand.jpg',
    imageAlt: 'Furnished living and dining space in a second-hand apartment',
    imageCaption: 'Second-hand sublease living room',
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
    platformsHint:
      'Check SGS Studentbostäder, Chalmers Studentbostäder, university housing pages, and Qasa.',
    watchOut:
      'Student accommodation usually requires an active study load, and studios or student rooms often have strict occupancy limits.',
    authorityLabel: 'University of Gothenburg — Student housing',
    authorityUrl: 'https://www.gu.se/en/welcome-services/academic-housing/student-housing',
    imageSrc: '/images/housing/inneboende.jpg',
    imageAlt: 'Compact private bedroom with desk and bed suitable for inneboende or student living',
    imageCaption: 'Inneboende private room setup',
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
    platformsHint:
      'Review association documents, municipal utility rules, and official rental/housing law guidance.',
    watchOut:
      'A rented or purchased house can seem cheaper upfront yet carry higher seasonal running costs; confirm subletting or BRF rules before committing.',
    authorityLabel: 'Hyresnämnden — Rent Tribunal & housing rules',
    authorityUrl: 'https://www.domstol.se/amnen/hyra-bostadsratt-och-arrende/',
    imageSrc: '/images/housing/studio.jpg',
    imageAlt: 'Compact studio room with bed and kitchenette area',
    imageCaption: 'Compact apartment / studio layout',
  },
};

const qasaTerms2026: { label: string; detail: string }[] = [
  {
    label: 'Service fee',
    detail:
      'Free for landlords; tenants pay a service fee starting from 5.95% of the monthly rent (locked for the agreement period).',
  },
  {
    label: 'Verification & credit checks',
    detail:
      'Qasa verifies landlord identity (e.g., via BankID) and runs credit checks on tenants who have a Swedish personnummer.',
  },
  {
    label: 'Deposits',
    detail:
      "Normally none required, though Qasa may require one month's rent after a credit check (paid to Qasa at least 10 days before move-in).",
  },
  {
    label: 'Insurance & guarantees',
    detail:
      'Includes a rent guarantee (up to 6 consecutive months / 60,000 SEK) and rental insurance via Hedvig for contracts signed from 1 July 2026 (up to 1,000,000 SEK coverage, 2,500 SEK deductible). Tenants with agreements starting from 1 October 2026 also receive 30 days of Hedvig home insurance.',
  },
  {
    label: 'Search tips',
    detail:
      'Most ads are in Swedish—use browser translation tools and watch for uthyres (for rent), tillsvidare (until further notice), korttid (short-term), möblerad (furnished), omöblerad (unfurnished), and whether prices are quoted per month (mån / månad) or per week (vecka). Always follow standard anti-scam rules: never pay outside a verified platform before viewing the property and signing a written agreement.',
  },
];

const houseRentalDetails: string[] = [
  'Whole-home vs. partial rentals: Renting a villa or radhus usually means taking over the entire house and yard, though some owners rent out a separate guest unit, basement/floor, or room (inneboende).',
  'Extra responsibilities on a house: Unlike a standard apartment where the landlord or association handles exterior upkeep, house tenants are often asked to handle routine yard care, snow shoveling on walkways/driveways, trash bin placement, and checking heating/water systems—confirm exact maintenance duties in writing before signing.',
];

const privatuthyrningslagenRules: { title: string; points: string[] }[] = [
  {
    title: 'Up to two homes',
    points: [
      'A private landlord can rent out up to two owned properties under the Private Rental Act (previously only one). If they rent out more than two, all rentals fall under the standard Tenancy Law.',
    ],
  },
  {
    title: 'Rent setting',
    points: [
      'Based on freedom of contract (market rent) as a fixed amount. Heating, hot water, and electricity can be agreed upon based on actual consumption, and contracts longer than one year can include index adjustments. Tenants can still apply to Hyresnämnden to reduce the rent if it is significantly higher (väsentligt högre) than what is generally charged for similar private rentals.',
    ],
  },
  {
    title: 'Notice periods',
    points: [
      'On indefinite (tillsvidare) contracts, both the landlord and tenant have a 3-month notice period.',
      'On fixed-term contracts, the landlord can no longer terminate early without serious grounds for forfeiture (such as unpaid rent, unauthorized subletting, or disturbances), while the tenant may terminate early with 3 months’ notice (to the end of a month).',
    ],
  },
  {
    title: 'Security of tenure (besittningsskydd)',
    points: [
      'Tenants renting privately owned property under the Private Rental Act do not have security of tenure when the rental period ends.',
    ],
  },
];

const buyingSteps: { step: string; title: string; description: string }[] = [
  {
    step: 'Step 1',
    title: 'Finances & Lånelöfte',
    description:
      'Set your budget and get preliminary mortgage approval (lånelöfte) from a bank. In Sweden, down payments are typically at least 15% of the purchase price (up to an 85% mortgage cap), and banks may ask for a larger down payment or stronger ties to Sweden if you lack local credit history or a Swedish bank account.',
  },
  {
    step: 'Step 2',
    title: 'Viewings (Visning) & Bidding (Budgivning)',
    description:
      'Most homes are listed via real estate agents (mäklare) and shown at open viewings (öppen visning). Bidding is typically transparent and conducted by phone, SMS, or digital log—bids in Sweden are not legally binding until a written purchase contract (köpekontrakt) is signed.',
  },
  {
    step: 'Step 3',
    title: 'Contract (Purchase Agreement) & Down Payment',
    description:
      'Once a bid is accepted, both parties sign the purchase agreement and you typically pay a ~10% deposit (handpenning / down payment) soon after signing.',
  },
  {
    step: 'Step 4',
    title: 'Inspection (Besiktning) & Association Approval',
    description:
      'For houses (villa / radhus), buyers commonly arrange an independent technical inspection (överlåtelsebesiktning)—either before signing or via a contingency clause in the contract—because the buyer has a strict duty to inspect (undersökningsplikt). For a bostadsrätt, the housing association (BRF) must approve you as a member.',
  },
  {
    step: 'Step 5',
    title: 'Tillträde (Handover & Settlement)',
    description:
      'On moving-in day (tillträdesdag), the remaining balance is settled through the bank/agent, keys are handed over, and ownership/registration is finalized.',
  },
];

const buyingPropertyTypes: {
  type: string;
  summary: string;
  extraNote?: string;
}[] = [
  {
    type: 'Apartment (Bostadsrätt)',
    summary:
      'You buy the right to live in the apartment through a housing cooperative (BRF), not the physical unit itself. Alongside your mortgage, you pay a monthly fee (månadsavgift) to the BRF. Always review the BRF’s annual report (årsredovisning), debt level, maintenance plan (underhållsplan), and any planned fee hikes. (Individually owned apartments, ägarlägenheter, exist in limited numbers and are owned outright like real estate.)',
  },
  {
    type: 'Detached House (Villa)',
    summary:
      'You buy the land and building as real property (fastighet). There is no BRF monthly fee, but you pay all property running costs, maintenance, and municipal/property charges yourself, and you apply for title registration (lagfart) and any mortgage deeds (pantbrev).',
    extraNote:
      "Lantmäteriet note (2026): From 1 May 2026, Lantmäteriet's property formation/surveying fees (lantmäteriförrättningar) are 1,900 SEK/hour (up from 1,800 SEK) with a 9,000 SEK base fee per case (up from 6,500 SEK, including rejections of incomplete applications). Check lantmateriet.se for current title deed and mortgage deed stamp duty (stämpelskatt) and administration fees before budgeting.",
  },
  {
    type: 'Townhouse (Radhus)',
    summary:
      'A radhus can be structured either as a bostadsrätt (part of a BRF with a monthly fee and shared rules/maintenance) or as a standalone fastighet (owned like a house, sometimes with a shared neighborhood/road association—samfällighet or gemensamhetsanläggning). Always check the ownership structure before bidding.',
  },
];

const householdScenarios: Record<
  HouseholdScenario,
  {
    label: string;
    title: string;
    summary: string;
    highlights: string[];
    tip: string;
    imageSrc?: string;
    imageAlt?: string;
    imageCaption?: string;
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
    imageSrc: '/images/housing/student-housing.jpg',
    imageAlt: 'Compact student studio room with bed and mini-kitchen',
    imageCaption: 'Student studio room layout',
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
    imageSrc: '/images/housing/working-from-home.jpg',
    imageAlt: 'Person working on a laptop at a dining table in a bright Swedish apartment',
    imageCaption: 'Settling into work in a furnished home',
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
    imageSrc: '/images/housing/homeq-logo.png',
    imageAlt: 'HomeQ logo',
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
    imageSrc: '/images/housing/bostadsformedlingen-stockholm.jpg',
    imageAlt: 'Bostadsförmedlingen Stockholm logo',
  },
  {
    name: 'SGS Studentbostäder',
    url: 'https://sgs.se/en/search-for-accommodation',
    tag: 'Gothenburg students · Free queue',
    note: 'Major student housing provider offering rooms and apartments with 1 queue point per day for eligible students.',
    imageSrc: '/images/housing/sgs-helmutsrogatan.jpg',
    imageAlt: 'SGS Studentbostäder sign at Helmutsrogatan in Gothenburg',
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
    imageSrc: '/images/housing/qasa-logo.png',
    imageAlt: 'Qasa logo',
  },
  {
    name: 'Samtrygg',
    url: 'https://www.samtrygg.se/',
    tag: 'Private rental marketplace',
    note: 'Second-hand homes across Sweden; check current service fees, payment handling, and rental protection terms.',
    imageSrc: '/images/housing/samtrygg-logo.png',
    imageAlt: 'Samtrygg logo',
  },
  {
    name: 'BostadsPortal',
    url: 'https://www.bostadsportal.se/',
    tag: 'Private landlord listings',
    note: 'Rental advertisement portal; check which contact features require a paid subscription before signing up.',
    imageSrc: '/images/housing/bostadsportal-logo.png',
    imageAlt: 'BostadsPortal logo',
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
  ['Lånelöfte', 'Preliminary mortgage approval'],
  ['Budgivning', 'Bidding process'],
  ['Köpekontrakt', 'Purchase agreement'],
  ['Handpenning', 'Initial purchase deposit (typically ~10%)'],
  ['Besiktning / Undersökningsplikt', 'Property inspection / buyer’s duty to inspect'],
  ['Månadsavgift', 'Monthly fee paid to a housing association (BRF)'],
  ['Lagfart', 'Title deed / property registration for real estate (fastighet)'],
  ['Pantbrev', 'Mortgage deed registered on real property (fastighet)'],
  ['Tillträde', 'Final settlement and key handover day'],
];

function PlatformCard({ site, badgeClass }: { site: PlatformLink; badgeClass: string }) {
  return (
    <a
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-2xl border border-slate-200 p-4 hover:border-blue-300 hover:bg-blue-50/30 transition group"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {site.imageSrc && (
            <img
              src={site.imageSrc}
              alt={site.imageAlt ?? site.name}
              className="w-11 h-11 rounded-xl object-contain bg-white border border-slate-100 p-1 shrink-0 select-none pointer-events-none"
            />
          )}
          <span className="font-bold text-slate-900 group-hover:text-blue-700 inline-flex items-center gap-1.5">
            {site.name} <ExternalLink size={14} />
          </span>
        </div>
        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full shrink-0 ${badgeClass}`}>
          {site.tag}
        </span>
      </div>
      <p className="text-xs text-slate-600 mt-2 leading-relaxed">{site.note}</p>
    </a>
  );
}

export default function HousingPage() {
  const [selectedTrack, setSelectedTrack] = useState<Track>('first-hand');
  const [selectedHousehold, setSelectedHousehold] = useState<HouseholdScenario>('worker');
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [enlargedImage, setEnlargedImage] = useState<EnlargedImage | null>(null);

  const active = tracks[selectedTrack];
  const activeHousehold = householdScenarios[selectedHousehold];

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return glossaryTerms;
    return glossaryTerms.filter(
      ([term, def]) => term.toLowerCase().includes(q) || def.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  useEffect(() => {
    if (!enlargedImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEnlargedImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enlargedImage]);

  const openEnlargeableImage = (img: EnlargedImage) => {
    setEnlargedImage(img);
  };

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

      <main className="max-w-6xl mx-auto px-5 py-14 space-y-6">
        {/* 1. Open by default */}
        <CollapsibleSection
          eyebrow="Housing models"
          title="1. Compare how housing works in Sweden"
          summary="First-hand, second-hand, room & student, and bostadsrätt or house."
          defaultOpen
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-slate-100">
            <p className="text-sm text-slate-600">Select a housing model:</p>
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

              <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                <button
                  type="button"
                  onClick={() =>
                    openEnlargeableImage({
                      src: active.imageSrc,
                      alt: active.imageAlt,
                      caption: active.imageCaption,
                    })
                  }
                  className="block w-full text-left group"
                >
                  <img
                    src={active.imageSrc}
                    alt={active.imageAlt}
                    className="w-full h-44 object-cover group-hover:scale-[1.02] transition"
                  />
                  <figcaption className="px-4 py-2.5 text-xs text-slate-600 border-t border-slate-200">
                    {active.imageCaption} · Click to enlarge
                  </figcaption>
                </button>
              </figure>
            </div>
          </div>
        </CollapsibleSection>

        {/* 2. Collapsed by default */}
        <CollapsibleSection
          eyebrow="Where to search"
          title="2. Housing queues & rental platforms"
          summary="First-hand queues, second-hand marketplaces, and Qasa 2026 terms."
        >
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 p-6 space-y-4">
                <h3 className="text-lg font-bold text-slate-900">
                  First-hand &amp; student queues
                </h3>
                <div className="space-y-3">
                  {firstHandPlatforms.map((site) => (
                    <PlatformCard
                      key={site.name}
                      site={site}
                      badgeClass="bg-blue-50 text-blue-700"
                    />
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 p-6 space-y-4">
                <h3 className="text-lg font-bold text-slate-900">
                  Second-hand &amp; relocation platforms
                </h3>
                <div className="space-y-3">
                  {secondHandPlatforms.map((site) => (
                    <PlatformCard
                      key={site.name}
                      site={site}
                      badgeClass="bg-amber-50 text-amber-800"
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Qasa terms &amp; 2026 notes</h3>
              <dl className="grid sm:grid-cols-2 gap-4">
                {qasaTerms2026.map((item) => (
                  <div key={item.label} className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                    <dt className="font-bold text-sm text-slate-900">{item.label}</dt>
                    <dd className="text-xs text-slate-600 mt-1 leading-relaxed">{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </CollapsibleSection>

        {/* 3. Collapsed by default */}
        <CollapsibleSection
          eyebrow="Tailored advice"
          title="3. Housing by household situation"
          summary="Students, professionals, couples & sambo, and families."
        >
          <div className="flex flex-wrap rounded-xl bg-slate-100 p-1 mb-6 w-fit">
            {(
              [
                ['student', 'Students', GraduationCap],
                ['worker', 'Professionals', Briefcase],
                ['couple-sambo', 'Couples & Sambo', HeartHandshake],
                ['family', 'Families', Users],
              ] as [HouseholdScenario, string, typeof GraduationCap][]
            ).map(([key, label, Icon]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedHousehold(key)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition ${
                  selectedHousehold === key
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon size={15} />
                {label}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xl font-bold">{activeHousehold.title}</h3>
              <p className="text-slate-600 leading-relaxed">{activeHousehold.summary}</p>
              <ul className="space-y-3">
                {activeHousehold.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-slate-700">
                    <FileCheck2 size={17} className="text-blue-700 flex-shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-2xl bg-[#edf4fb] border border-blue-100 p-4 text-sm text-slate-700">
                <strong className="text-blue-900">Practical tip:</strong> {activeHousehold.tip}
              </div>
            </div>

            {activeHousehold.imageSrc && (
              <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                <button
                  type="button"
                  onClick={() =>
                    openEnlargeableImage({
                      src: activeHousehold.imageSrc!,
                      alt: activeHousehold.imageAlt ?? activeHousehold.title,
                      caption: activeHousehold.imageCaption ?? activeHousehold.title,
                    })
                  }
                  className="block w-full text-left group"
                >
                  <img
                    src={activeHousehold.imageSrc}
                    alt={activeHousehold.imageAlt ?? activeHousehold.title}
                    className="w-full h-56 object-cover group-hover:scale-[1.02] transition"
                  />
                  <figcaption className="px-4 py-2.5 text-xs text-slate-600 border-t border-slate-200">
                    {activeHousehold.imageCaption} · Click to enlarge
                  </figcaption>
                </button>
              </figure>
            )}
          </div>
        </CollapsibleSection>

        {/* 4. Collapsed by default */}
        <CollapsibleSection
          title="4. House rentals & Private Rental Act"
          summary="Villa/radhus upkeep and Privatuthyrningslagen rules."
        >
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 p-6 space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Renting a house (Villa / Radhus)</h3>
              <ul className="space-y-3 text-sm text-slate-700">
                {houseRentalDetails.map((d) => (
                  <li key={d} className="flex items-start gap-2.5">
                    <FileCheck2 size={17} className="text-blue-700 flex-shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 space-y-4">
              <h3 className="text-lg font-bold text-slate-900">
                Private Rental Act (Privatuthyrningslagen)
              </h3>
              <div className="space-y-4">
                {privatuthyrningslagenRules.map((rule) => (
                  <div key={rule.title} className="space-y-1">
                    <div className="font-bold text-sm text-slate-900">{rule.title}</div>
                    {rule.points.map((pt) => (
                      <p key={pt} className="text-sm text-slate-600 leading-relaxed">
                        {pt}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CollapsibleSection>

        {/* 5. Collapsed by default */}
        <CollapsibleSection
          eyebrow="Ownership"
          title="5. Buying a home in Sweden"
          summary="5-step purchase process and bostadsrätt, villa, and radhus fees."
        >
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Step-by-step purchase process</h3>
              {buyingSteps.map((s) => (
                <div key={s.step} className="rounded-2xl border border-slate-200 p-4 space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    {s.step}
                  </div>
                  <div className="font-bold text-slate-900">{s.title}</div>
                  <p className="text-sm text-slate-600 leading-relaxed">{s.description}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Property types &amp; fees</h3>
              {buyingPropertyTypes.map((prop) => (
                <div key={prop.type} className="rounded-2xl border border-slate-200 p-4 space-y-2">
                  <div className="font-bold text-slate-900">{prop.type}</div>
                  <p className="text-sm text-slate-600 leading-relaxed">{prop.summary}</p>
                  {prop.extraNote && (
                    <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-3">
                      {prop.extraNote}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </CollapsibleSection>

        {/* 6. Collapsed by default */}
        <CollapsibleSection
          title="6. Housing & move-in timeline"
          summary="Before arrival, first 2–4 weeks, and first 1–3 months."
        >
          <StageTimeline phases={timelinePhases} />
        </CollapsibleSection>

        {/* 7. Collapsed by default */}
        <CollapsibleSection
          title="7. Move-in checklist & scam red flags"
          summary="Safeguards before transferring money or signing."
        >
          <div className="grid lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-3">
              <ProgressChecklist
                heading="Move-in & contract checklist"
                subtitle="Tick off each safeguard before transferring money or signing."
                items={housingChecklist}
                defaultCheckedIds={['queues']}
              />
            </div>

            <div className="lg:col-span-2 bg-amber-50 border border-amber-200 rounded-3xl p-7 space-y-4">
              <div className="flex items-center gap-2 text-amber-900 font-bold">
                <AlertTriangle size={19} /> Rental scam red flags
              </div>
              <ul className="space-y-3 text-sm text-amber-950">
                {scamRedFlags.map((flag) => (
                  <li key={flag} className="flex items-start gap-2.5">
                    <ShieldCheck size={17} className="text-amber-700 flex-shrink-0 mt-0.5" />
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CollapsibleSection>

        {/* 8. Collapsed by default */}
        <CollapsibleSection
          eyebrow="Quick reference"
          title="8. Housing glossary"
          summary="Filter Swedish housing terms."
        >
          <div className="flex justify-end mb-5">
            <div className="relative">
              <Search size={17} className="absolute left-3.5 top-3 text-slate-400" />
              <input
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder="Filter terms..."
                aria-label="Filter housing glossary terms"
                className="pl-10 pr-4 py-2.5 border border-slate-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-300 w-full sm:w-64"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredGlossary.map(([term, def]) => (
              <div
                key={term}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4"
              >
                <div className="font-bold text-sm text-slate-900">{term}</div>
                <div className="text-xs text-slate-600 mt-1 leading-relaxed">{def}</div>
              </div>
            ))}
          </div>
        </CollapsibleSection>
      </main>

      <TopicPageFooter />

      {/* Lightbox Modal */}
      {enlargedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={enlargedImage.caption}
          className="fixed inset-0 z-50 bg-slate-950/80 p-4 flex items-center justify-center"
          onClick={() => setEnlargedImage(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
              <span className="text-sm font-semibold text-slate-800">
                {enlargedImage.caption}
              </span>
              <button
                type="button"
                onClick={() => setEnlargedImage(null)}
                aria-label="Close enlarged image"
                className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={enlargedImage.src}
              alt={enlargedImage.alt}
              className="w-full max-h-[75vh] object-contain bg-slate-950"
            />
          </div>
        </div>
      )}
    </div>
  );
}
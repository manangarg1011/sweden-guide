'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  Briefcase,
  Building2,
  CalendarClock,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  Home,
  KeyRound,
  Landmark,
  Scale,
  Search,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import TopicHero from '@/components/TopicHero';
import StageTimeline, { type TimelinePhase } from '@/components/StageTimeline';
import ProgressChecklist, { type ChecklistItem } from '@/components/ProgressChecklist';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import CollapsibleSection from '@/components/CollapsibleSection';
import TabSwitcher, { type TabOption } from '@/components/TabSwitcher';

type Track = 'first-hand' | 'second-hand' | 'room-student' | 'bostadsratt-house';
type HouseholdScenario = 'student' | 'worker' | 'couple-sambo' | 'family';

interface PlatformLink {
  name: string;
  url: string;
  tag: string;
  note: string;
  imageSrc?: string;
  imageAlt?: string;
  extraLinks?: { label: string; url: string }[];
}

interface EnlargedImage {
  src: string;
  alt: string;
  caption: string;
}

const trackOptions: readonly TabOption<Track>[] = [
  { value: 'first-hand', label: 'First-hand' },
  { value: 'second-hand', label: 'Second-hand' },
  { value: 'room-student', label: 'Room & Student' },
  { value: 'bostadsratt-house', label: 'Bostadsrätt & House' },
];

const householdOptions: readonly TabOption<HouseholdScenario>[] = [
  { value: 'student', label: 'Students', icon: GraduationCap },
  { value: 'worker', label: 'Professionals', icon: Briefcase },
  { value: 'couple-sambo', label: 'Couples & Sambo', icon: HeartHandshake },
  { value: 'family', label: 'Families', icon: Users },
];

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
      'Register early on platforms like HomeQ, Boplats Väst (SEK 200 annual queue fee per City of Gothenburg info), or Bostadsförmedlingen Stockholm—even before arriving in Sweden.',
      'Check how each landlord selects tenants (queue points, application date, income, or random selection) and whether points reset after signing.',
      'Review rent inclusions (heating, water, electricity, internet), notice periods, and move-in condition notes before signing.',
    ],
    platformsHint:
      'Key platforms: HomeQ, Boplats Väst, Bostadsförmedlingen Stockholm, and direct landlords (Poseidon, Bostadsbolaget, Familjebostäder, Wallenstam, Willhem, Ivar Kjellberg, HSB Göteborg).',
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
      'Common channels: Qasa, Samtrygg, BostadsPortal, HousingAnywhere, Facebook groups/Marketplace, and verified landlord listings.',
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
      'Studentbostad: register with university student housing providers (such as SGS Studentbostäder—free queue, 1 point/day—or Chalmers Studentbostäder in Gothenburg) and check study-credit rules.',
      'Temporary stays (hotels, aparthotels, hostels, serviced apartments, or short-term contracts / korttidskontrakt) give you a base for viewings upon arrival.',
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

const queuePointsTable: { duration: string; points: string }[] = [
  { duration: '1 month', points: '~30' },
  { duration: '6 months', points: '~180' },
  { duration: '1 year', points: '~365' },
  { duration: '2 years', points: '~730' },
  { duration: '3 years', points: '~1,095' },
];

const landlordDocumentsTable: { document: string; purpose: string }[] = [
  { document: 'Passport or valid ID', purpose: 'Identity verification' },
  { document: 'Personnummer or samordningsnummer', purpose: 'Identification and registration' },
  { document: 'Employment contract', purpose: 'Proof of employment' },
  { document: 'Recent payslips', purpose: 'Proof of income' },
  { document: 'Employer certificate', purpose: 'Confirmation of employment' },
  { document: 'Admission letter', purpose: 'For students' },
  { document: 'Study certificate', purpose: 'To qualify for student accommodation' },
  { document: 'Residence permit', purpose: 'Where relevant' },
  { document: 'Bank statements', purpose: 'If requested to verify finances' },
  { document: 'Previous landlord reference', purpose: 'Rental history' },
];

const roomCountTable: { swedish: string; meaning: string }[] = [
  { swedish: '1 rum och kök (1 rok)', meaning: 'One room plus kitchen, usually a studio' },
  { swedish: '2 rum och kök (2 rok)', meaning: 'One bedroom, one living room and kitchen' },
  { swedish: '3 rum och kök (3 rok)', meaning: 'Two bedrooms/living areas and kitchen' },
  { swedish: '4 rum och kök (4 rok)', meaning: 'Three bedrooms/living areas and kitchen' },
];

const monthlyBudgetTable: { expense: string; check: string }[] = [
  { expense: 'Monthly rent', check: 'Basic rent' },
  { expense: 'Electricity', check: 'Included or separate?' },
  { expense: 'Heating', check: 'Included or separate?' },
  { expense: 'Water', check: 'Included or separate?' },
  { expense: 'Internet', check: 'Included or separate?' },
  { expense: 'Parking', check: 'Additional cost?' },
  { expense: 'Home insurance', check: 'Usually your responsibility' },
  { expense: 'Deposit', check: 'If required by the agreement' },
];

const ownershipTypesTable: { type: string; meaning: string }[] = [
  { type: 'Hyresrätt', meaning: 'Rental apartment' },
  { type: 'Bostadsrätt', meaning: 'Apartment owned through membership in a housing association' },
  { type: 'Villa', meaning: 'Detached house' },
  { type: 'Ägarlägenhet', meaning: 'Individually owned apartment' },
  { type: 'Studentbostad', meaning: 'Student accommodation' },
];

const searchStrategyWeeks: { week: string; actions: string }[] = [
  { week: 'Week 1', actions: 'Register on HomeQ and Boplats; prepare documents' },
  { week: 'Week 1', actions: 'Contact private landlords and search Qasa' },
  { week: 'Week 2', actions: 'Expand the search to Mölndal, Partille and Kungälv' },
  { week: 'Week 2–3', actions: 'Arrange viewings and compare contracts' },
  { week: 'Week 3–4', actions: 'Verify the landlord, sign an agreement and arrange your move' },
];

const officialResourcesTable: { org: string; scope: string; href: string }[] = [
  {
    org: 'Migrationsverket',
    scope: 'Residence permits and family immigration',
    href: 'https://www.migrationsverket.se/en.html',
  },
  {
    org: 'Skatteverket',
    scope: 'Population registration and address changes',
    href: 'https://www.skatteverket.se/servicelankar/otherlanguages/englishengelska.4.12815e4f14a62bc048f4edc.html',
  },
  {
    org: 'Swedish Courts',
    scope: 'Rental law and disputes',
    href: 'https://www.domstol.se/',
  },
  {
    org: 'Konsumentverket',
    scope: 'Consumer and rental guidance',
    href: 'https://www.konsumentverket.se/en/engelska/',
  },
  {
    org: 'Boverket',
    scope: 'Housing market information',
    href: 'https://www.boverket.se/en/start/',
  },
  {
    org: 'Försäkringskassan',
    scope: 'Housing allowance',
    href: 'https://www.forsakringskassan.se/english',
  },
  {
    org: 'Hyresgästföreningen',
    scope: 'Tenant rights and advice',
    href: 'https://www.hyresgastforeningen.se/',
  },
  {
    org: 'Gothenburg Municipality',
    scope: 'Local housing information',
    href: 'https://goteborg.se/wps/portal?uri=gbglnk%3A20221017142247575',
  },
];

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
      'Understand Swedish room counts: 1 rok is a studio (1 room + kitchen), 2 rok is 1 bedroom + living room + kitchen, and 3 rok is 2 bedrooms + living room + kitchen (the kitchen is not counted as a room).',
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
    extraLinks: [
      { label: 'What is HomeQ', url: 'https://help.homeq.se/en/articles/65918-what-is-homeq' },
      {
        label: 'How applying works',
        url: 'https://help.homeq.se/en/articles/92983-how-do-i-apply-for-apartments-and-how-does-the-process-work',
      },
    ],
  },
  {
    name: 'Boplats Väst',
    url: 'https://boplats.se/',
    tag: 'Gothenburg · SEK 200/yr',
    note: 'Municipal housing agency for Gothenburg and surrounding areas; SEK 200 annual queue fee per City of Gothenburg guidance.',
    extraLinks: [
      {
        label: 'City of Gothenburg housing info',
        url: 'https://goteborg.se/wps/portal/start/bygga-bo-och-leva-hallbart/bostader-och-lokaler/soka-bostad/bostadsformedling',
      },
      {
        label: 'How to find a home (PDF)',
        url: 'https://goteborg.se/wps/wcm/connect/ed9c0192-a9e1-4adc-9a7b-5417837c20a5/250516-002-B725+S%C3%A5+s%C3%B6ker+du+bostad%2C+broschyr+ENGELSKA_2025.pdf?MOD=AJPERES',
      },
    ],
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
    extraLinks: [{ label: 'Our properties', url: 'https://sgs.se/en/our-properties' }],
  },
  {
    name: 'Chalmers Studentbostäder',
    url: 'https://www.chalmersstudentbostader.se/en/',
    tag: 'Chalmers / GU students',
    note: 'Student accommodation in Gothenburg for eligible Chalmers and University of Gothenburg students.',
    extraLinks: [
      {
        label: 'GU student housing',
        url: 'https://www.gu.se/en/welcome-services/academic-housing/student-housing',
      },
      {
        label: 'Chalmers housing',
        url: 'https://www.chalmers.se/en/education/study-at-chalmers/living-in-sweden/housing/',
      },
    ],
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

const directGothenburgLandlords = [
  'Poseidon',
  'Bostadsbolaget',
  'Familjebostäder',
  'Wallenstam',
  'Willhem',
  'Ivar Kjellberg',
  'HSB Göteborg',
];

const contractChecklistItems: ChecklistItem[] = [
  { id: 'c-id', label: "Confirm the landlord's identity" },
  { id: 'c-perm', label: 'Confirm the landlord owns the property or has permission to rent it out' },
  { id: 'c-view', label: 'Visit the apartment or arrange a reliable live video viewing' },
  { id: 'c-addr', label: 'Check the full address and apartment number' },
  { id: 'c-furn', label: 'Check whether the apartment is furnished (and request an inventory list)' },
  { id: 'c-rent', label: 'Confirm the monthly rent and additional charges' },
  { id: 'c-dep', label: 'Check the deposit and refund conditions' },
  { id: 'c-dates', label: 'Check the contract start and end dates' },
  { id: 'c-notice', label: 'Understand the notice period (uppsägningstid)' },
  { id: 'c-util', label: 'Confirm who pays electricity, heating, water and internet' },
  { id: 'c-pets', label: 'Check whether pets are allowed, if relevant' },
  { id: 'c-reg', label: 'Ask whether you can register your address there' },
  { id: 'c-photo', label: 'Photograph existing damage before moving in' },
  { id: 'c-sign', label: 'Make sure both parties have signed the agreement' },
];

const timelinePhases: TimelinePhase[] = [
  {
    phase: 'Before Arrival',
    title: 'Queues, Documents & Temporary Base',
    items: [
      'Join HomeQ, Boplats Väst, or Bostadsförmedlingen Stockholm early to build queue points.',
      'Prepare ID/passport, employment contract or admission letter, payslips, employer certificate, and bank statements.',
      'Book temporary accommodation (hotels, aparthotels, hostels, serviced apartments) if moving with family or arriving without a signed lease.',
    ],
  },
  {
    phase: 'First 2–4 Weeks',
    title: 'Search, Viewings & Written Contract',
    items: [
      'Search across platforms, direct landlords (Poseidon, Bostadsbolaget, Familjebostäder, Wallenstam, Willhem, Ivar Kjellberg, HSB Göteborg), and nearby suburbs (Mölndal, Partille, Kungälv).',
      'Attend an in-person or reliable live video viewing and confirm landlord/BRF permission to sublet.',
      'Sign a clear written agreement stating rent, included utilities, deposit refund rules, notice period, and maintenance duties.',
    ],
  },
  {
    phase: 'First 1–3 Months',
    title: 'Insurance, Utilities & Folkbokföring',
    items: [
      'Set up home insurance (hemförsäkring), electricity (elnätsavtal + elhandelsavtal), and broadband if separate.',
      'Take timestamped move-in photos and register your address (folkbokföring) with Skatteverket if staying 1+ year.',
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
  'Landlord is abroad: claims they cannot show the flat yet asks for a transfer to secure it.',
  'Unusually cheap rent: an apartment in a popular area is advertised at an unrealistically low price.',
  'Payment before viewing: demands money to reserve a home before you verify ID, viewing, and a written contract (Swedish Police advice).',
  'No sublet permission: claims to sublet from a housing company but cannot show written owner/BRF/Hyresnämnden approval.',
  'Anonymous payments: requests transfers via untraceable/anonymous services instead of documented channels.',
];

const glossaryTerms: [string, string][] = [
  ['Bostad', 'Home / housing'],
  ['Lägenhet', 'Apartment'],
  ['Hyresvärd', 'Landlord'],
  ['Hyresgäst', 'Tenant'],
  ['Hyra', 'Rent'],
  ['Förstahand / Andrahand', 'First-hand rental vs. second-hand sublease'],
  ['Inneboende', 'Lodger renting a bedroom while the resident owner/tenant lives there'],
  ['Bostadskö', 'Housing queue'],
  ['Köpoäng / Kötid', 'Queue points / accumulated waiting time in a housing queue'],
  ['Ledig lägenhet', 'Available apartment'],
  ['Intresseanmälan', 'Expression of interest'],
  ['Visning', 'Apartment viewing'],
  ['Hyreskontrakt', 'Rental agreement'],
  ['Deposition', 'Deposit'],
  ['Uppsägningstid', 'Notice period required to end a rental contract'],
  ['Möblerad / Omöblerad', 'Furnished / unfurnished'],
  ['El / Värme / Vatten', 'Electricity / heating / water'],
  ['1 rok / 2 rok / 3 rok / 4 rok', '1, 2, 3, or 4 rooms plus kitchen (living room counts as a room)'],
  ['Bostadsrätt', 'Apartment owned via membership in a housing association (BRF)'],
  ['Hyresrätt', 'Rental apartment'],
  ['Villa / Radhus', 'Detached house / townhouse'],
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
    <div className="rounded-2xl border border-slate-200 p-4 hover:border-blue-300 hover:bg-blue-50/30 transition group space-y-2.5">
      <a
        href={site.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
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
          <span
            className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full shrink-0 ${badgeClass}`}
          >
            {site.tag}
          </span>
        </div>
        <p className="text-xs text-slate-600 mt-2 leading-relaxed">{site.note}</p>
      </a>

      {site.extraLinks && site.extraLinks.length > 0 && (
        <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 border-t border-slate-100">
          {site.extraLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-700 hover:underline"
            >
              {link.label} <ExternalLink size={11} />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export function HousingClient() {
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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
          >
            <ArrowLeft size={16} /> Back to home
          </Link>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-white border border-slate-200 rounded-full px-3 py-1">
            <CalendarClock size={13} className="text-blue-700" />
            Verified against official info as of 15 December 2026
          </span>
        </div>

        <CollapsibleSection
          eyebrow="Housing models"
          title="1. Compare how housing works in Sweden"
          summary="First-hand, second-hand, room & student, ownership types, and bostadsrätt or house."
          defaultOpen
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-slate-100">
            <p className="text-sm text-slate-600">Select a housing model:</p>
            <TabSwitcher
              ariaLabel="Housing models"
              variant="pill"
              options={trackOptions}
              value={selectedTrack}
              onChange={setSelectedTrack}
              className="self-start"
            />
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
                  className="block w-full text-left cursor-zoom-in"
                >
                  <img
                    src={active.imageSrc}
                    alt={active.imageAlt}
                    className="w-full h-44 object-cover"
                  />
                  <figcaption className="px-4 py-2.5 text-xs text-slate-600">
                    {active.imageCaption}
                  </figcaption>
                </button>
              </figure>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 space-y-3">
            <h4 className="font-bold text-slate-900 text-sm">
              Housing ownership types in Sweden
            </h4>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold">Type</th>
                    <th className="py-2.5 px-4 font-semibold">Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {ownershipTypesTable.map((row) => (
                    <tr key={row.type}>
                      <td className="py-2.5 px-4 font-semibold text-slate-900">{row.type}</td>
                      <td className="py-2.5 px-4 text-slate-600">{row.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          eyebrow="Tailored guidance"
          title="2. Housing tips by household situation & documents"
          summary="Students, professionals, couples & sambo, families, room counts, and landlord documents."
        >
          <TabSwitcher
            ariaLabel="Household housing scenarios"
            variant="pill"
            options={householdOptions}
            value={selectedHousehold}
            onChange={setSelectedHousehold}
            className="mb-6"
          />

          <div className="grid lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 rounded-2xl border border-slate-200 p-6 space-y-4">
              <h3 className="text-xl font-bold text-slate-900">{activeHousehold.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{activeHousehold.summary}</p>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {activeHousehold.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-xl bg-[#edf4fb] border border-blue-100 p-4 text-sm text-slate-700">
                <strong className="text-blue-900">Tip:</strong> {activeHousehold.tip}
              </div>
            </div>

            {activeHousehold.imageSrc && (
              <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <button
                  type="button"
                  onClick={() =>
                    openEnlargeableImage({
                      src: activeHousehold.imageSrc!,
                      alt: activeHousehold.imageAlt ?? activeHousehold.label,
                      caption: activeHousehold.imageCaption ?? activeHousehold.label,
                    })
                  }
                  className="block w-full text-left cursor-zoom-in"
                >
                  <img
                    src={activeHousehold.imageSrc}
                    alt={activeHousehold.imageAlt ?? activeHousehold.label}
                    className="w-full h-52 object-cover"
                  />
                  <figcaption className="px-4 py-2.5 text-xs text-slate-600">
                    {activeHousehold.imageCaption}
                  </figcaption>
                </button>
              </figure>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 grid lg:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 text-sm">
                What &ldquo;rok&rdquo; means (room counts)
              </h4>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                    <tr>
                      <th className="py-2.5 px-4 font-semibold">Swedish term</th>
                      <th className="py-2.5 px-4 font-semibold">Meaning</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {roomCountTable.map((row) => (
                      <tr key={row.swedish}>
                        <td className="py-2.5 px-4 font-semibold text-slate-900">{row.swedish}</td>
                        <td className="py-2.5 px-4 text-slate-600">{row.meaning}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-slate-500">
                If you are joining family on a residence permit, verify Migrationsverket&apos;s current
                maintenance and housing requirements.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 text-sm">
                Documents landlords commonly ask for
              </h4>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                    <tr>
                      <th className="py-2.5 px-4 font-semibold">Document</th>
                      <th className="py-2.5 px-4 font-semibold">Why it may be needed</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {landlordDocumentsTable.map((row) => (
                      <tr key={row.document}>
                        <td className="py-2.5 px-4 font-semibold text-slate-900">
                          {row.document}
                        </td>
                        <td className="py-2.5 px-4 text-slate-600">{row.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-slate-500">
                No personnummer yet? Ask private/second-hand landlords if a passport,
                samordningsnummer, and employment contract are accepted. Unemployed applicants should
                check each landlord&apos;s income, savings, or guarantor rules.
              </p>
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          eyebrow="Where to search"
          title="3. Housing queues, direct landlords & rental platforms"
          summary="First-hand queues, illustrative queue points, direct landlords, and Qasa 2026 terms."
        >
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900">First-hand queues &amp; student housing</h3>
              {firstHandPlatforms.map((site) => (
                <PlatformCard
                  key={site.name}
                  site={site}
                  badgeClass="bg-blue-50 text-blue-700"
                />
              ))}
            </div>
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900">Second-hand &amp; relocation platforms</h3>
              {secondHandPlatforms.map((site) => (
                <PlatformCard
                  key={site.name}
                  site={site}
                  badgeClass="bg-emerald-50 text-emerald-700"
                />
              ))}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                <h4 className="font-bold text-slate-900 text-sm">
                  Facebook groups &amp; Marketplace
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Useful for rooms and private offers (e.g., <em>Apartments for rent in Gothenburg</em>,{' '}
                  <em>Housing in Stockholm</em>, <em>Expats in Sweden</em>, <em>Accommodation in Malmö</em>),
                  but scam risk is high—verify every listing.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                <h4 className="font-bold text-slate-900 text-sm">
                  Direct Gothenburg housing companies (examples)
                </h4>
                <p className="text-[11px] text-slate-500">
                  Not an exhaustive list—many municipal and private landlords also advertise directly.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {directGothenburgLandlords.map((company) => (
                    <span
                      key={company}
                      className="text-xs font-medium text-slate-700 bg-slate-100 rounded-full px-2.5 py-1"
                    >
                      {company}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid lg:grid-cols-3 gap-6 items-start">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <h4 className="font-bold text-slate-900 text-sm">
                Illustrative queue points (1 pt/day)
              </h4>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                    <tr>
                      <th className="py-2 px-3 font-semibold">Time in queue</th>
                      <th className="py-2 px-3 font-semibold">Points (approx.)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {queuePointsTable.map((r) => (
                      <tr key={r.duration}>
                        <td className="py-2 px-3 text-slate-700">{r.duration}</td>
                        <td className="py-2 px-3 font-semibold text-slate-900">{r.points}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Selection can also depend on application date, income, or random draw. Queue points
                often reset after signing a regular first-hand contract (provider rules vary).
              </p>
            </div>

            <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-3">
              <h4 className="font-bold text-slate-900 text-sm">Qasa 2026 terms to keep in mind</h4>
              <dl className="grid sm:grid-cols-2 gap-3 text-xs text-slate-600">
                {qasaTerms2026.map((t) => (
                  <div key={t.label} className="rounded-xl bg-white border border-slate-200 p-3">
                    <dt className="font-bold text-slate-900">{t.label}</dt>
                    <dd className="mt-1 leading-relaxed">{t.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          eyebrow="Costs, rules & buying"
          title="4. Monthly budget, Private Rental Act (2026), disputes & buying"
          summary="Budget checklist, Privatuthyrningslagen, Hyresnämnden/bostadsbidrag, and buying steps."
        >
          <div className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                <h3 className="font-bold text-slate-900 text-sm">Monthly rent &amp; budget check</h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                      <tr>
                        <th className="py-2 px-3 font-semibold">Expense</th>
                        <th className="py-2 px-3 font-semibold">What to check</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {monthlyBudgetTable.map((row) => (
                        <tr key={row.expense}>
                          <td className="py-2 px-3 font-semibold text-slate-900">{row.expense}</td>
                          <td className="py-2 px-3 text-slate-600">{row.check}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Deposits (deposition) are often 1–2 months&apos; rent in second-hand deals—never
                  confuse a deposit with advance rent, and keep traceable receipts.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <Scale size={17} className="text-blue-700" />
                  Disputes &amp; when rent is hard to afford
                </div>
                <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
                  <p>
                    <strong className="text-slate-900">Hyresnämnden (Rent Tribunal):</strong> Handles
                    certain rental disputes, including subletting permissions, rent levels, and
                    tenancy rights.
                  </p>
                  <p>
                    <strong className="text-slate-900">Hyresgästföreningen:</strong> Tenant advice
                    and support on agreements, repairs, and disputes. Do not stop paying rent
                    unilaterally during a dispute—get advice first.
                  </p>
                  <p>
                    <strong className="text-slate-900">Bostadsbidrag &amp; ekonomiskt bistånd:</strong>{' '}
                    Means-tested housing allowance via Försäkringskassan (age, income, housing
                    costs, children) or municipal social services assistance.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {privatuthyrningslagenRules.map((rule) => (
                <div key={rule.title} className="rounded-2xl border border-slate-200 p-5 space-y-2">
                  <h3 className="font-bold text-slate-900 text-sm">{rule.title}</h3>
                  {rule.points.map((p) => (
                    <p key={p} className="text-xs text-slate-600 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#edf4fb] border border-blue-100 p-5 space-y-2">
              <h3 className="font-bold text-blue-950 text-sm">Renting a house (villa / radhus)</h3>
              {houseRentalDetails.map((d) => (
                <p key={d} className="text-xs text-slate-700 leading-relaxed">
                  {d}
                </p>
              ))}
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-slate-900">Property types when buying</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {buyingPropertyTypes.map((prop) => (
                  <div
                    key={prop.type}
                    className="rounded-2xl border border-slate-200 p-5 space-y-2"
                  >
                    <div className="font-bold text-slate-900 text-sm">{prop.type}</div>
                    <p className="text-xs text-slate-600 leading-relaxed">{prop.summary}</p>
                    {prop.extraNote && (
                      <p className="text-[11px] text-blue-900 bg-blue-50 rounded-xl p-3 leading-relaxed">
                        {prop.extraNote}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {buyingSteps.map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1.5"
                >
                  <span className="text-[11px] font-bold uppercase text-blue-700">{s.step}</span>
                  <h4 className="font-bold text-slate-900 text-sm">{s.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          eyebrow="Timeline, contracts & safety"
          title="5. Move-in timeline, 14-point contract check, scams & glossary"
          summary="4-week Gothenburg strategy, contract checklist, anti-scam flags, official links, and glossary."
        >
          <div className="space-y-8">
            <StageTimeline phases={timelinePhases} />

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <h3 className="font-bold text-slate-900 text-sm">
                Sample 4-week search strategy (Gothenburg)
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                    <tr>
                      <th className="py-2 px-4 font-semibold w-32">Week</th>
                      <th className="py-2 px-4 font-semibold">What to do</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {searchStrategyWeeks.map((item, idx) => (
                      <tr key={`${item.week}-${idx}`}>
                        <td className="py-2 px-4 font-semibold text-slate-900">{item.week}</td>
                        <td className="py-2 px-4 text-slate-600">{item.actions}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-slate-500">
                Illustrative plan only—not a guarantee of securing a lease within four weeks.
              </p>
            </div>

            <div className="grid lg:grid-cols-5 gap-8 items-start">
              <div className="lg:col-span-3 space-y-6">
                <ProgressChecklist
                  storageKey="housing-setup"
                  heading="Housing setup checklist"
                  subtitle="Track your housing and registration steps."
                  items={housingChecklist}
                />

                <ProgressChecklist
                  storageKey="housing-contract-14"
                  heading="Before signing your rental contract (14 checks)"
                  subtitle="Verify identity, ownership, terms, and move-in condition before signing."
                  items={contractChecklistItems}
                />
              </div>

              <div className="lg:col-span-2 space-y-4">
                <div className="rounded-3xl bg-amber-50 border border-amber-200 p-6 space-y-3">
                  <div className="flex items-center gap-2 text-amber-950 font-bold text-sm">
                    <AlertTriangle size={18} /> Rental Scam Red Flags
                  </div>
                  <ul className="space-y-2 text-xs text-amber-950 leading-relaxed">
                    {scamRedFlags.map((flag) => (
                      <li key={flag}>• {flag}</li>
                    ))}
                  </ul>
                  <p className="text-[11px] text-amber-900 pt-1">
                    If fraud is suspected: stop contact, avoid sharing extra ID/money, alert your
                    bank immediately, and report to the Swedish Police (Polisen).
                  </p>
                </div>

                <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-2">
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                    <ShieldCheck size={17} className="text-blue-700" /> Document Everything
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Keep written sublet approvals, inventory lists, and timestamped move-in photos to
                    protect your deposit. After move-in, arrange <em>hemförsäkring</em>, electricity
                    (<em>elnätsavtal</em> + <em>elhandelsavtal</em>), broadband, <em>tvättstuga</em>{' '}
                    booking, waste sorting, and Skatteverket <em>folkbokföring</em>.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h3 className="font-bold text-slate-900 text-sm">Official resources</h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                    <tr>
                      <th className="py-2.5 px-4 font-semibold">Organisation</th>
                      <th className="py-2.5 px-4 font-semibold">What to find there</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {officialResourcesTable.map((row) => (
                      <tr key={row.org}>
                        <td className="py-2.5 px-4 font-semibold text-slate-900">
                          <a
                            href={row.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-blue-700 hover:underline"
                          >
                            {row.org} <ExternalLink size={12} />
                          </a>
                        </td>
                        <td className="py-2.5 px-4 text-slate-600">{row.scope}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <h3 className="font-bold text-slate-900">Swedish housing glossary</h3>
                <div className="relative w-full sm:w-64">
                  <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
                  <input
                    value={glossaryQuery}
                    onChange={(e) => setGlossaryQuery(e.target.value)}
                    placeholder="Filter terms..."
                    aria-label="Filter housing glossary terms"
                    className="pl-10 pr-4 py-2 border border-slate-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-300 w-full"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredGlossary.map(([term, def]) => (
                  <div
                    key={term}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <div className="font-bold text-sm text-slate-900">{term}</div>
                    <p className="text-xs text-slate-600 mt-1">{def}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CollapsibleSection>
      </main>

      <TopicPageFooter />

      {enlargedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={enlargedImage.caption}
          onClick={() => setEnlargedImage(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 p-4 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full rounded-2xl overflow-hidden bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
              <p className="text-sm font-semibold text-slate-900">{enlargedImage.caption}</p>
              <button
                type="button"
                onClick={() => setEnlargedImage(null)}
                aria-label="Close image preview"
                className="p-1 text-slate-600 hover:text-slate-900"
              >
                <X size={20} />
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